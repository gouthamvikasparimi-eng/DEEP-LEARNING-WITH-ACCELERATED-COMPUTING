const video = document.getElementById('cameraVideo');
const stage = document.getElementById('cameraStage');
const placeholder = document.getElementById('cameraPlaceholder');
const startBtn = document.getElementById('startCamera');
const stopBtn = document.getElementById('stopCamera');
const feedStatus = document.getElementById('feedStatus');
const cameraHint = document.getElementById('cameraHint');
let cameraStream = null;
let clockTimer = null;
let elapsed = 0;

function updateClock() {
  elapsed++;
  const h = String(Math.floor(elapsed / 3600)).padStart(2, '0');
  const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
  const s = String(elapsed % 60).padStart(2, '0');
  document.getElementById('clock').textContent = `${h}:${m}:${s}`;
}

startBtn.addEventListener('click', async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    cameraHint.textContent = 'Camera access needs HTTPS or localhost in a supported browser.';
    return;
  }
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    video.srcObject = cameraStream;
    stage.classList.add('active');
    placeholder.style.display = 'none';
    startBtn.disabled = true;
    stopBtn.disabled = false;
    feedStatus.textContent = '● CAMERA LIVE';
    feedStatus.style.color = '#78a84c';
    cameraHint.textContent = 'Live camera preview active.';
    elapsed = 0;
    clearInterval(clockTimer);
    clockTimer = setInterval(updateClock, 1000);
  } catch (error) {
    cameraHint.textContent = error.name === 'NotAllowedError'
      ? 'Camera permission denied. Allow access in your browser settings.'
      : 'Unable to start camera. Check that a camera is connected.';
  }
});

function stopCamera() {
  if (cameraStream) cameraStream.getTracks().forEach(track => track.stop());
  cameraStream = null;
  video.srcObject = null;
  stage.classList.remove('active');
  placeholder.style.display = 'flex';
  startBtn.disabled = false;
  stopBtn.disabled = true;
  feedStatus.textContent = '● CAMERA OFF';
  feedStatus.style.color = '';
  cameraHint.textContent = 'Camera preview stopped.';
  clearInterval(clockTimer);
}
stopBtn.addEventListener('click', stopCamera);
window.addEventListener('beforeunload', stopCamera);

const signs = {
  stop: {
    label: 'STOP SIGN', description: 'Stop the vehicle completely and proceed only when it is safe.',
    confidence: 98.4, id: 'TS-001', symbol: 'STOP', color: '#e94e43', shape: 'octagon', status: 'DEMO RESULT'
  },
  speed: {
    label: 'SPEED LIMIT · 40', description: 'Maximum permitted speed indicated by this sample sign: 40 km/h.',
    confidence: 96.8, id: 'TS-002', symbol: '40', color: '#fff', shape: 'circle', status: 'DEMO RESULT'
  },
  noentry: {
    label: 'NO ENTRY', description: 'Vehicles are not permitted to enter from this direction.',
    confidence: 97.2, id: 'TS-003', symbol: '—', color: '#e94e43', shape: 'circle', status: 'DEMO RESULT'
  },
  pedestrian: {
    label: 'PEDESTRIAN CROSSING', description: 'Be alert and slow down for pedestrians crossing the road.',
    confidence: 94.6, id: 'TS-004', symbol: '🚶', color: '#f2d34f', shape: 'diamond', status: 'DEMO RESULT'
  }
};

function classify(key) {
  const sign = signs[key];
  if (!sign) return;
  const signBox = document.getElementById('resultSign');
  signBox.style.borderRadius = sign.shape === 'octagon' ? '15px' : sign.shape === 'diamond' ? '12px' : '50%';
  signBox.style.transform = sign.shape === 'diamond' ? 'rotate(45deg) scale(.83)' : 'none';
  signBox.style.background = sign.color;
  signBox.style.border = sign.shape === 'circle' && key === 'speed' ? '7px solid #e94e43' : '1px solid #e5ebe2';
  signBox.style.color = key === 'speed' ? '#17211f' : key === 'pedestrian' ? '#26352b' : '#fff';
  const symbol = signBox.querySelector('.sign-symbol');
  symbol.textContent = sign.symbol;
  symbol.style.fontSize = key === 'stop' ? '12px' : key === 'speed' ? '30px' : key === 'pedestrian' ? '24px' : '34px';
  symbol.style.transform = sign.shape === 'diamond' ? 'rotate(-45deg)' : 'none';
  document.getElementById('resultLabel').textContent = sign.label;
  document.getElementById('resultDescription').textContent = sign.description;
  document.getElementById('confidenceText').textContent = `${sign.confidence.toFixed(1)}%`;
  document.getElementById('confidenceBar').style.width = `${sign.confidence}%`;
  document.getElementById('classId').textContent = sign.id;
  document.getElementById('resultStatus').textContent = sign.status;
}

document.getElementById('classifySample').addEventListener('click', () => {
  const key = document.getElementById('sampleSign').value;
  if (!key) {
    document.getElementById('sampleSign').focus();
    document.getElementById('resultDescription').textContent = 'Please choose a sample traffic sign first.';
    return;
  }
  classify(key);
});
