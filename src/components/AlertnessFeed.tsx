import React, { useState, useEffect, useRef } from 'react';
import { Camera, RefreshCw, Volume2, VolumeX, Eye, ShieldAlert, CheckCircle, Smartphone } from 'lucide-react';
import { DriverState, AlertnessMetrics } from '../types';

export default function AlertnessFeed() {
  const [driverState, setDriverState] = useState<DriverState>('normal');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [useWebcam, setUseWebcam] = useState(false);
  const [isPlayingAlertBeep, setIsPlayingAlertBeep] = useState(false);
  
  // Real-time chart data
  const [chartPoints, setChartPoints] = useState<number[]>([98, 97, 98, 96, 95, 96, 94, 94, 95, 96]);
  
  // Audio state
  const audioContextRef = useRef<AudioContext | null>(null);
  const beepOscillatorRef = useRef<OscillatorNode | null>(null);
  const beepGainRef = useRef<GainNode | null>(null);
  const beepIntervalId = useRef<any | null>(null);

  // Video / Canvas states for webcam biometric demo
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);

  // Metrics representation
  const [metrics, setMetrics] = useState<AlertnessMetrics>({
    alertnessScore: 98,
    perclos: 0.08,
    blinkRate: 14,
    headTilt: 2,
    sensorStatus: 'active',
    eyeState: 'scanning'
  });

  // Handle audio synth play when alertness drops below 75 %
  useEffect(() => {
    const isDrowsy = metrics.alertnessScore < 75;
    if (isDrowsy && soundEnabled) {
      if (!isPlayingAlertBeep) {
        startBeep();
      }
    } else {
      stopBeep();
    }
  }, [metrics.alertnessScore, soundEnabled]);

  // Cleanup audio upon unmount
  useEffect(() => {
    return () => {
      stopBeep();
      stopWebcam();
    };
  }, []);

  const startBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.connect(ctx.destination);
      beepGainRef.current = gainNode;

      // 440Hz alarm hum, pulsed at 3.0Hz (333ms intervals)
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.connect(gainNode);
      osc.start();
      beepOscillatorRef.current = osc;

      setIsPlayingAlertBeep(true);

      let toggle = false;
      const interval = setInterval(() => {
        if (!beepGainRef.current || ctx.state === 'closed') return;
        toggle = !toggle;
        // high contrast 3Hz alarm volume wave
        beepGainRef.current.gain.linearRampToValueAtTime(toggle ? 0.08 : 0, ctx.currentTime + 0.04);
      }, 166);

      beepIntervalId.current = interval;
    } catch (err) {
      console.warn("Web Audio API blocked by security context browser policies:", err);
    }
  };

  const stopBeep = () => {
    if (beepIntervalId.current) {
      clearInterval(beepIntervalId.current);
      beepIntervalId.current = null;
    }
    if (beepOscillatorRef.current) {
      try { beepOscillatorRef.current.stop(); } catch(e){}
      beepOscillatorRef.current = null;
    }
    if (audioContextRef.current) {
      try { audioContextRef.current.close(); } catch(e){}
      audioContextRef.current = null;
    }
    setIsPlayingAlertBeep(false);
  };

  // Generate real-time random jitter for realistic telemetry graph feed animation
  useEffect(() => {
    const interval = setInterval(() => {
      setChartPoints(prev => {
        let base = 95;
        if (driverState === 'fatigue') base = 72;
        if (driverState === 'distracted') base = 81;
        if (driverState === 'asleep') base = 34;

        const jitter = (Math.random() - 0.5) * 5;
        const nextScore = Math.max(10, Math.min(100, Math.round(base + jitter)));

        // Update current instant metrics
        setMetrics(m => ({
          alertnessScore: nextScore,
          perclos: driverState === 'asleep' ? 0.98 : driverState === 'fatigue' ? 0.35 : 0.08 + Math.random() * 0.04,
          blinkRate: driverState === 'asleep' ? 0 : driverState === 'fatigue' ? 6 : 14 + Math.round(Math.random() * 4),
          headTilt: driverState === 'fatigue' ? 12 + Math.round(Math.random() * 8) : driverState === 'distracted' ? -22 : Math.round(Math.random() * 4),
          sensorStatus: nextScore < 70 ? 'alert' : nextScore < 85 ? 'warning' : 'active',
          eyeState: driverState === 'asleep' ? 'closed' : driverState === 'fatigue' ? 'closed' : 'scanning'
        }));

        const cropped = [...prev, nextScore];
        if (cropped.length > 25) cropped.shift();
        return cropped;
      });
    }, 450);

    return () => clearInterval(interval);
  }, [driverState]);

  // Webcam activation and tracking rendering loop
  const toggleWebcam = async () => {
    if (useWebcam) {
      stopWebcam();
    } else {
      await startWebcam();
    }
  };

  const startWebcam = async () => {
    try {
      setUseWebcam(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 400, height: 300 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          startOverlayLoop();
        };
      }
    } catch (err) {
      console.error("Webcam access denied:", err);
      setUseWebcam(false);
      alert("Webcam request declined or device occupies by another app. Reverting to interactive simulator.");
    }
  };

  const stopWebcam = () => {
    setUseWebcam(false);
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const startOverlayLoop = () => {
    const draw = () => {
      if (!useWebcam && !videoRef.current) return;
      const canvas = canvasRef.current;
      const video = videoRef.current;
      if (!canvas || !video) {
        animationFrameId.current = requestAnimationFrame(draw);
        return;
      }
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Match canvas dimensions to the video container
      if (canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw real video frames to the canvas 
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Overlay biometric target matrices for an incredible tech effect!
      const t = Date.now();
      
      // Face scanning box
      ctx.strokeStyle = driverState === 'asleep' ? '#F49127' : '#3F49A6';
      ctx.lineWidth = 2;
      ctx.strokeRect(canvas.width * 0.3, canvas.height * 0.25, canvas.width * 0.4, canvas.height * 0.5);

      // Subtle corners for cyber-scanning HUD
      const bx = canvas.width * 0.3;
      const by = canvas.height * 0.25;
      const bw = canvas.width * 0.4;
      const bh = canvas.height * 0.5;

      // Draw cyber brackets
      ctx.fillStyle = '#F49127';
      // top left corner
      ctx.fillRect(bx - 3, by - 3, 15, 3);
      ctx.fillRect(bx - 3, by - 3, 3, 15);
      // top right corner
      ctx.fillRect(bx + bw - 12, by - 3, 15, 3);
      ctx.fillRect(bx + bw, by - 3, 3, 15);
      // bottom left
      ctx.fillRect(bx - 3, by + bh - 12, 3, 15);
      ctx.fillRect(bx - 3, by + bh, 15, 3);
      // bottom right
      ctx.fillRect(bx + bw, by + bh - 12, 3, 15);
      ctx.fillRect(bx + bw - 12, by + bh, 15, 3);

      // Eye Box Targets
      const eyeY = by + bh * 0.25;
      const leftEyeX = bx + bw * 0.25;
      const rightEyeX = bx + bw * 0.75;
      
      const blinkClosed = driverState === 'asleep' || (driverState === 'fatigue' && Math.sin(t / 150) > 0.4);

      // Draw high contrast target crosshair & blink markers
      ctx.lineWidth = 1;
      
      // Left eye box
      ctx.strokeStyle = blinkClosed ? '#F49127' : '#bdc2ff';
      ctx.strokeRect(leftEyeX - 20, eyeY - 12, 40, 24);
      // Right eye box
      ctx.strokeRect(rightEyeX - 20, eyeY - 12, 40, 24);

      // Simulated tracking coordinates
      ctx.font = '10px Courier New';
      if (blinkClosed) {
        ctx.fillStyle = '#F49127';
        ctx.fillText("BLINK_ALERT [CLOSED]", leftEyeX - 45, eyeY - 20);
        ctx.fillText("BLINK_ALERT [CLOSED]", rightEyeX - 45, eyeY - 20);
      } else {
        ctx.fillStyle = '#bdc2ff';
        ctx.fillText("GAZE_CENTER_OK", leftEyeX - 35, eyeY - 20);
        ctx.fillText("GAZE_CENTER_OK", rightEyeX - 35, eyeY - 20);
        // Draw little center pupil dots
        ctx.fillStyle = '#F49127';
        ctx.beginPath();
        ctx.arc(leftEyeX + Math.sin(t / 800) * 2, eyeY, 3, 0, Math.PI * 2);
        ctx.arc(rightEyeX + Math.sin(t / 800) * 2, eyeY, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Add head horizontal roll axis markers
      ctx.strokeStyle = '#3F49A6';
      ctx.beginPath();
      ctx.moveTo(canvas.width * 0.1, canvas.height * 0.5);
      ctx.lineTo(canvas.width * 0.9, canvas.height * 0.5);
      ctx.stroke();

      // Sweeping scan-line
      const scanLineY = by + ((t / 7) % bh);
      ctx.strokeStyle = 'rgba(244, 145, 39, 0.4)';
      ctx.beginPath();
      ctx.moveTo(bx, scanLineY);
      ctx.lineTo(bx + bw, scanLineY);
      ctx.stroke();

      // Calibration status overlay text
      ctx.fillStyle = '#00ff88';
      ctx.fillText(`60FPS CALIBRATED // HD_EYE_FEED`, 20, 25);
      ctx.fillText(`VEYE_009 TRK: ACTIVE`, 20, 40);

      animationFrameId.current = requestAnimationFrame(draw);
    };

    animationFrameId.current = requestAnimationFrame(draw);
  };

  // Convert real points into SVG paths smoothly for high-speed responsiveness
  const chartWidth = 720;
  const chartHeight = 160;
  const generateSvgPath = () => {
    if (chartPoints.length < 2) return '';
    const pointsSpan = chartWidth / (chartPoints.length - 1);
    
    return chartPoints.map((val, idx) => {
      const x = idx * pointsSpan;
      // invert coordinates (lower top, higher bottom)
      const y = chartHeight - (val / 100) * chartHeight;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <section id="simulator" className="py-24 bg-[#131314] relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-mono text-brand-orange uppercase tracking-widest font-semibold block mb-3">Live Telemetry Environment</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">Real-Time Alertness Feed</h2>
          <p className="text-base text-[#c6c5d4]">
            Test our system using our predictive behavioral model simulator, or trigger your webcam to experience our real-time eye scan tracking overlay demo.
          </p>
        </div>

        {/* Simulator Grid wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Panel - LEFT (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6 bg-[#1c1b1c] rounded-2xl border border-white/5 p-6 shadow-xl">
            <div>
              <h3 className="text-lg font-display font-semibold text-white mb-1">State Simulator</h3>
              <p className="text-xs text-[#c6c5d4]/60">Select behaviors to feed simulated telemetry data to the live safety algorithms.</p>
            </div>

            {/* Simulated behaviors */}
            <div className="space-y-3">
              <button
                onClick={() => setDriverState('normal')}
                className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  driverState === 'normal' 
                    ? 'bg-brand-blue/15 border-brand-blue text-white ring-2 ring-brand-blue/20' 
                    : 'bg-white/3 border-white/5 text-white/70 hover:bg-white/6 hover:border-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <CheckCircle className={`w-5 h-5 ${driverState === 'normal' ? 'text-brand-orange' : 'text-white/40'}`} />
                  <span className="text-sm font-semibold">Standard Alertness</span>
                </div>
                <span className="text-xs font-mono bg-white/5 px-2 py-0.5 rounded text-white/40 font-medium">95-100%</span>
              </button>

              <button
                onClick={() => setDriverState('fatigue')}
                className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  driverState === 'fatigue' 
                    ? 'bg-brand-orange/15 border-brand-orange text-white ring-2 ring-brand-orange/20' 
                    : 'bg-white/3 border-white/5 text-white/70 hover:bg-white/6 hover:border-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${driverState === 'fatigue' ? 'border-brand-orange text-brand-orange' : 'border-white/40 text-white/40'}`}>F</span>
                  <span className="text-sm font-semibold">Micro-Nod Drowsiness</span>
                </div>
                <span className="text-xs font-mono bg-white/5 px-2 py-0.5 rounded text-white/40 font-medium">70-75%</span>
              </button>

              <button
                onClick={() => setDriverState('distracted')}
                className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  driverState === 'distracted' 
                    ? 'bg-[#bec2ff]/15 border-[#bec2ff] text-white' 
                    : 'bg-white/3 border-white/5 text-white/70 hover:bg-white/6 hover:border-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${driverState === 'distracted' ? 'border-[#bec2ff] text-[#bec2ff]' : 'border-white/40 text-white/40'}`}>D</span>
                  <span className="text-sm font-semibold">Gaze Out-of-Bounds</span>
                </div>
                <span className="text-xs font-mono bg-white/5 px-2 py-0.5 rounded text-white/40 font-medium">80-84%</span>
              </button>

              <button
                onClick={() => setDriverState('asleep')}
                className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  driverState === 'asleep' 
                    ? 'bg-brand-orange/20 border-brand-orange text-white ring-2 ring-brand-orange/30 animate-pulse-fast' 
                    : 'bg-white/3 border-white/5 text-white/70 hover:bg-white/6 hover:border-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <ShieldAlert className={`w-5 h-5 ${driverState === 'asleep' ? 'text-brand-orange animate-bounce' : 'text-white/40'}`} />
                  <span className="text-sm font-semibold text-white">Closed Eyes (Asleep)</span>
                </div>
                <span className="text-xs font-mono bg-brand-orange/20 px-2 py-0.5 rounded text-brand-orange font-bold uppercase animate-pulse">Critical</span>
              </button>
            </div>

            {/* Audio Toggle & Camera Toggle buttons */}
            <div className="border-t border-white/5 pt-6 space-y-4">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`w-full py-3 px-4 rounded-xl font-sans text-xs font-bold tracking-wider uppercase border flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                  soundEnabled 
                    ? 'bg-brand-blue text-white border-brand-blue hover:bg-brand-blue/80' 
                    : 'bg-white/3 border-white/10 text-white/60 hover:bg-white/7 hover:text-white'
                }`}
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-4 h-4 text-brand-orange" />
                    <span>Acoustic Pulse (On)</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4" />
                    <span>Acoustic Pulse (Muted)</span>
                  </>
                )}
              </button>

              <button
                onClick={toggleWebcam}
                className="w-full py-3 px-4 rounded-xl font-sans text-xs font-bold tracking-wider uppercase border bg-white/5 border-white/10 hover:bg-white/8 text-white flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4 text-brand-orange" />
                <span>{useWebcam ? "Disable Webcam Scan" : "Enable Webcam Scan"}</span>
              </button>
            </div>

          </div>

          {/* Interactive Screen - RIGHT (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Real Camera Feed or Virtual Eye Sensor Visualization Header */}
            <div className="bg-[#1c1b1c] rounded-2xl border border-white/5 overflow-hidden shadow-xl">
              
              <div className="p-4 bg-brand-blue/10 border-b border-white/5 flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center space-x-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00ff88] animate-ping" />
                  <span className="text-xs font-mono font-bold uppercase text-white tracking-wider flex items-center gap-1.5">
                    Sensor: <span className="text-brand-orange">VEYE_009</span>
                  </span>
                </div>

                <div className="flex items-center space-x-6 text-xs font-mono">
                  <div className="flex items-center space-x-1.5 text-white/50">
                    <span className="w-2 h-2 rounded-full bg-brand-orange" />
                    <span>Confidence Rate (99.8%)</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-white/50">
                    <span className="w-2 h-2 rounded-full bg-brand-blue" />
                    <span>Driver Baseline</span>
                  </div>
                </div>
              </div>

              {/* Feed frame (webcam or simulated visual dashboard grid) */}
              <div className="relative aspect-video max-h-[380px] w-full bg-[#0e0e0f] flex items-center justify-center overflow-hidden">
                
                {useWebcam ? (
                  <div className="relative w-full h-full">
                    {/* Hidden actual video node */}
                    <video 
                      ref={videoRef}
                      playsInline 
                      muted 
                      className="hidden"
                    />
                    {/* Visible overlaid high-contrast tech Canvas render */}
                    <canvas 
                      ref={canvasRef} 
                      className="w-full h-full object-cover scale-x-[-1]" 
                    />
                  </div>
                ) : (
                  // Virtual Dashboard eye scanning viewport if webcam is disabled
                  <div className="relative w-full h-full flex flex-col justify-between p-6">
                    
                    {/* background cyber grid helper */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#3f49a607_1px,transparent_1px),linear-gradient(to_bottom,#3f49a607_1px,transparent_1px)] bg-[size:32px_32px]" />
                    
                    {/* Upper Telemetry lines */}
                    <div className="relative z-10 flex justify-between items-start">
                      <div className="text-[10px] font-mono text-white/40 space-y-1">
                        <div>DEV_ID: 1042-88B</div>
                        <div>LATENCY: 12.4ms</div>
                        <div>FPS: 60.0 [STABLE]</div>
                      </div>
                      <div className="text-[10px] font-mono text-white/40 text-right space-y-1">
                        <div>SYS_STATUS: CALIBRATED</div>
                        <div>SIGNAL_DB: -11.2</div>
                        <div>CORE_TEMP: 42.4°C</div>
                      </div>
                    </div>

                    {/* Scanning eye vectors animation artwork */}
                    <div className="relative z-10 flex items-center justify-center space-x-16">
                      
                      {/* Left Cyber Eye Graphic */}
                      <div className="flex flex-col items-center">
                        <div className={`relative w-24 h-16 rounded-full border-2 flex items-center justify-center overflow-hidden transition-all duration-300 ${
                          driverState === 'asleep' 
                            ? 'h-[2px] border-brand-orange animate-pulse bg-brand-orange/40' 
                            : 'border-white/20 bg-white/3'
                        }`}>
                          {/* Pupils and dilation matrices */}
                          {driverState !== 'asleep' && (
                            <div className="absolute w-10 h-10 rounded-full border border-white/5 bg-brand-blue/30 flex items-center justify-center">
                              <div className={`w-4 h-4 rounded-full bg-brand-orange transition-all duration-300 ${driverState === 'fatigue' ? 'scale-130' : 'scale-100'}`} />
                            </div>
                          )}
                          {/* Scan Sweep overlay inside eye */}
                          <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-white opacity-40 animate-[gazeSweep_3s_infinite_linear]" />
                        </div>
                        <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest mt-3">Target Left Pupil</span>
                      </div>

                      {/* Right Cyber Eye Graphic */}
                      <div className="flex flex-col items-center">
                        <div className={`relative w-24 h-16 rounded-full border-2 flex items-center justify-center overflow-hidden transition-all duration-300 ${
                          driverState === 'asleep' 
                            ? 'h-[2px] border-brand-orange animate-pulse bg-brand-orange/40' 
                            : 'border-white/20 bg-white/3'
                        }`}>
                          {driverState !== 'asleep' && (
                            <div className="absolute w-10 h-10 rounded-full border border-white/5 bg-brand-blue/30 flex items-center justify-center">
                              <div className={`w-4 h-4 rounded-full bg-brand-orange transition-all duration-300 ${driverState === 'fatigue' ? 'scale-130' : 'scale-100'}`} />
                            </div>
                          )}
                          <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-white opacity-40 animate-[gazeSweep_3s_infinite_linear]" />
                        </div>
                        <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest mt-3">Target Right Pupil</span>
                      </div>

                    </div>

                    {/* Scan line visual inside virtual sandbox */}
                    <div className="absolute left-0 right-0 w-full h-[1px] bg-brand-orange/35 top-[40%] animate-[bounce_5s_infinite_ease-in-out]" />

                    {/* Low parameters row */}
                    <div className="relative z-10 flex justify-between items-end border-t border-white/5 pt-4">
                      <div className="flex items-center space-x-2">
                        <span className={`w-2 h-2 rounded-full ${metrics.alertnessScore < 75 ? 'bg-brand-orange' : 'bg-brand-blue'}`} />
                        <span className="text-[9px] sm:text-xs font-mono text-white/50">OCULAR VECTORS: NORMAL</span>
                      </div>
                      <span className="text-[10px] font-mono text-brand-orange">CAMERA FEED DISCONNECTED -- MOCK HUD</span>
                    </div>

                  </div>
                )}

                {/* Simulated drowsiness safety notification alert banner */}
                {metrics.alertnessScore < 75 && (
                  <div className="absolute inset-0 bg-brand-orange/15 border-4 border-brand-orange z-20 flex flex-col items-center justify-center p-6 text-center animate-[flashAlert_1s_infinite_ease-in-out]">
                    <ShieldAlert className="w-16 h-16 text-brand-orange mb-3 animate-bounce" />
                    <h4 className="text-xl sm:text-2xl font-display font-black text-white tracking-tight">ALERTNESS ALERT CRITICAL</h4>
                    <p className="text-xs sm:text-sm text-[#e5e2e3] font-mono tracking-wider mt-2 bg-black/80 px-4 py-2 rounded-lg border border-brand-orange/40">
                      EMITTING 3.0 Hz CARRIER RESTORATION PULSE -- RESTORING COGNITIVE FLOW
                    </p>
                  </div>
                )}

              </div>

            </div>

            {/* Simulated Live Alertness Score Waveform Timeline Graphic Container */}
            <div className="bg-[#1c1b1c] rounded-2xl border border-white/5 p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div>
                  <h4 className="text-sm font-mono text-white/60 uppercase tracking-widest">Real-Time Alertness Graph Timeline</h4>
                  <div className="text-2xl font-display font-bold text-white tracking-tight mt-1 flex items-baseline space-x-1.5">
                    <span>{metrics.alertnessScore}%</span>
                    <span className="text-xs font-mono text-white/40 font-normal">INSTANT STATE</span>
                  </div>
                </div>

                {/* Instant Metrics Columns */}
                <div className="flex space-x-6">
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-white/40 uppercase">PERCLOS index</div>
                    <div className="text-sm font-mono text-white mt-0.5">{(metrics.perclos * 100).toFixed(0)}%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-white/40 uppercase">Blink per min</div>
                    <div className="text-sm font-mono text-white mt-0.5">{metrics.blinkRate}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-white/40 uppercase">Head axis</div>
                    <div className="text-sm font-mono text-white mt-0.5">{metrics.headTilt}°</div>
                  </div>
                </div>
              </div>

              {/* Responsive SVG real-time wave graph */}
              <div className="w-full h-[160px] bg-black/40 rounded-xl border border-white/5 px-2 relative flex items-center overflow-hidden">
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                  {/* Grid lines */}
                  <line x1="0" y1="40" x2="100%" y2="40" stroke="rgba(255,255,255,0.02)" />
                  <line x1="0" y1="80" x2="100%" y2="80" stroke="rgba(255,255,255,0.02)" />
                  <line x1="0" y1="120" x2="100%" y2="120" stroke="rgba(255,255,255,0.02)" />

                  {/* Gradient Area path for eye level */}
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3F49A6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#3F49A6" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Render the actual vector line path */}
                  <path 
                    d={generateSvgPath()}
                    fill="none" 
                    stroke={metrics.alertnessScore < 75 ? "#F49127" : "#bec2ff"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-all duration-300"
                  />
                  
                </svg>
              </div>

            </div>

          </div>

        </div>

      </div>

      <style>{`
        @keyframes gazeSweep {
          0% { left: 0%; }
          100% { left: 100%; }
        }
        @keyframes flashAlert {
          0%, 100% { opacity: 1; border-color: #F49127; }
          50% { opacity: 0.94; border-color: #ff3c00; }
        }
      `}</style>
    </section>
  );
}
