// Heart Rate Aura Reader - Main JavaScript
// Language translations
const translations = {
    th: {
        title: "Heart Rate Aura Reader - วิเคราะห์ออร่าด้วยวิทยาศาสตร์",
        subtitle: "วิเคราะห์ออร่าด้วยเทคโนโลยี PPG มาตรฐานสากล",
        startButton: "เริ่มวิเคราะห์ออร่า",
        stopButton: "หยุดการวิเคราะห์",
        loading: "กำลังเตรียมกล้อง...",
        analyzing: "กำลังวิเคราะห์...",
        fingerGuide: "วางนิ้วบนกล้องและแฟลช",
        heartRate: "อัตราการเต้นหัวใจ",
        hrv: "ความแปรปรวนของหัวใจ",
        stress: "ระดับความเครียด",
        auraColor: "สีออร่า",
        instructions: "วิธีการใช้งาน",
        step1: "เปิดแฟลช",
        step1desc: "ตรวจสอบให้แน่ใจว่าแฟลชเปิด",
        step2: "วางนิ้วบนกล้อง",
        step2desc: "ปิดกล้องและแฟลชให้มิดชิด",
        step3: "อยู่นิ่งๆ",
        step3desc: "รอ 15-30 วินาทีโดยไม่ขยับ",
        step4: "ดูผลลัพธ์",
        step4desc: "ระบบแสดงออร่าและข้อมูลหัวใจ",
        tips: "เคล็ดลับ:",
        tip1: "ใช้ในที่แสงไม่จ้าเกินไป",
        tip2: "ทำความสะอาดเลนส์กล้องก่อนใช้",
        tip3: "หายใจเป็นปกติระหว่างการวัด",
        tip4: "หากไม่ได้ผล ลองปรับตำแหน่งนิ้ว",
        compatibility: "รุ่นมือถือที่รองรับ:",
        requirements: "ข้อกำหนด: กล้องหลัง + แฟลช LED + เบราว์เซอร์ที่รองรับ Camera API",
        notSupported: "ไม่รองรับ: มือถือรุ่นเก่าก่อนปี 2018, มือถือที่ไม่มีแฟลช"
    },
    en: {
        title: "Heart Rate Aura Reader - Scientific Aura Analysis",
        subtitle: "Analyze your aura using international standard PPG technology",
        startButton: "Start Aura Analysis",
        stopButton: "Stop Analysis",
        loading: "Preparing camera...",
        analyzing: "Analyzing...",
        fingerGuide: "Place finger on camera and flash",
        heartRate: "Heart Rate",
        hrv: "Heart Rate Variability",
        stress: "Stress Level",
        auraColor: "Aura Color",
        instructions: "How to Use",
        step1: "Turn on Flash",
        step1desc: "Make sure the flash is enabled",
        step2: "Place Finger on Camera",
        step2desc: "Cover camera and flash completely",
        step3: "Stay Still",
        step3desc: "Wait 15-30 seconds without moving",
        step4: "View Results",
        step4desc: "System displays aura and heart data",
        tips: "Tips:",
        tip1: "Use in moderate lighting conditions",
        tip2: "Clean camera lens before use",
        tip3: "Breathe normally during measurement",
        tip4: "If it doesn't work, try adjusting finger position",
        compatibility: "Supported Phone Models:",
        requirements: "Requirements: Rear camera + LED flash + Browser with Camera API support",
        notSupported: "Not supported: Old phones before 2018, phones without flash"
    },
    zh: {
        title: "心率光环读取器 - 科学光环分析",
        subtitle: "使用国际标准PPG技术分析您的光环",
        startButton: "开始光环分析",
        stopButton: "停止分析",
        loading: "准备相机中...",
        analyzing: "分析中...",
        fingerGuide: "将手指放在相机和闪光灯上",
        heartRate: "心率",
        hrv: "心率变异性",
        stress: "压力水平",
        auraColor: "光环颜色",
        instructions: "使用方法",
        step1: "打开闪光灯",
        step1desc: "确保闪光灯已启用",
        step2: "将手指放在相机上",
        step2desc: "完全覆盖相机和闪光灯",
        step3: "保持静止",
        step3desc: "等待15-30秒不要移动",
        step4: "查看结果",
        step4desc: "系统显示光环和心脏数据",
        tips: "提示：",
        tip1: "在适度的光照条件下使用",
        tip2: "使用前清洁相机镜头",
        tip3: "测量期间正常呼吸",
        tip4: "如果不起作用，请尝试调整手指位置",
        compatibility: "支持的手机型号：",
        requirements: "要求：后置摄像头 + LED闪光灯 + 支持Camera API的浏览器",
        notSupported: "不支持：2018年前的旧手机，没有闪光灯的手机"
    },
    ja: {
        title: "心拍オーラリーダー - 科学的オーラ分析",
        subtitle: "国際標準PPG技術を使用してオーラを分析",
        startButton: "オーラ分析開始",
        stopButton: "分析停止",
        loading: "カメラを準備中...",
        analyzing: "分析中...",
        fingerGuide: "カメラとフラッシュに指を置いてください",
        heartRate: "心拍数",
        hrv: "心拍変動",
        stress: "ストレスレベル",
        auraColor: "オーラの色",
        instructions: "使用方法",
        step1: "フラッシュをオンにする",
        step1desc: "フラッシュが有効になっていることを確認",
        step2: "カメラに指を置く",
        step2desc: "カメラとフラッシュを完全に覆う",
        step3: "じっとしている",
        step3desc: "15-30秒間動かずに待つ",
        step4: "結果を見る",
        step4desc: "システムがオーラと心臓データを表示",
        tips: "ヒント：",
        tip1: "適度な照明条件で使用",
        tip2: "使用前にカメラレンズを清掃",
        tip3: "測定中は正常に呼吸",
        tip4: "うまくいかない場合は指の位置を調整",
        compatibility: "対応機種：",
        requirements: "要件：リアカメラ + LEDフラッシュ + Camera API対応ブラウザ",
        notSupported: "非対応：2018年以前の古い携帯電話、フラッシュなしの携帯電話"
    }
};

// Language management
let currentLanguage = localStorage.getItem('selectedLanguage') || 'th';

function updateLanguageContent() {
    const lang = currentLanguage;
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update dynamic content
    updateDynamicContent();
}

function updateDynamicContent() {
    const lang = currentLanguage;
    
    // Update button text
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    if (startBtn) startBtn.textContent = translations[lang].startButton;
    if (stopBtn) stopBtn.textContent = translations[lang].stopButton;
    
    // Update status text
    const status = document.getElementById('status');
    if (status && status.textContent.includes('กำลัง')) {
        status.textContent = translations[lang].loading;
    }
}

// Language functionality
function initializeLanguage() {
    const savedLang = localStorage.getItem('selectedLanguage') || 'th';
    changeLanguage(savedLang);
    
    // Add dropdown functionality
    const dropdownBtn = document.getElementById('langDropdownBtn');
    const dropdownMenu = document.getElementById('langDropdownMenu');
    const langOptions = document.querySelectorAll('.lang-option');
    
    // Toggle dropdown
    dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('show');
        dropdownBtn.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        dropdownMenu.classList.remove('show');
        dropdownBtn.classList.remove('active');
    });
    
    // Handle language selection
    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const selectedLang = option.getAttribute('data-lang');
            changeLanguage(selectedLang);
            dropdownMenu.classList.remove('show');
            dropdownBtn.classList.remove('active');
        });
    });
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('selectedLanguage', lang);
    
    // Update current language display
    const currentFlag = document.getElementById('currentLangFlag');
    const currentText = document.getElementById('currentLangText');
    
    const langData = {
        'th': { flag: '🇹🇭', text: 'ไทย' },
        'en': { flag: '🇺🇸', text: 'English' },
        'zh': { flag: '🇨🇳', text: '中文' },
        'ja': { flag: '🇯🇵', text: '日本語' }
    };
    
    if (currentFlag && currentText && langData[lang]) {
        currentFlag.textContent = langData[lang].flag;
        currentText.textContent = langData[lang].text;
    }
    
    // Update all translatable elements
    updateLanguageContent();
}

// Initialize language system
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguage();
});

class HeartRateAuraReader {
    constructor() {
        this.video = document.getElementById('video');
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.ppgCanvas = document.getElementById('ppgCanvas');
        this.ppgCtx = this.ppgCanvas.getContext('2d');
        
        this.isRecording = false;
        this.stream = null;
        this.animationId = null;
        
        // PPG Data
        this.ppgData = [];
        this.heartRateData = [];
        this.timestamps = [];
        this.lastBeatTime = 0;
        this.beatCount = 0;
        
        // Analysis parameters
        this.sampleRate = 30; // fps
        this.windowSize = 150; // 5 seconds at 30fps
        this.minBPM = 50;
        this.maxBPM = 180;
        
        // Current readings
        this.currentBPM = 0;
        this.currentHRV = 0;
        this.currentStress = 0;
        this.currentAura = null;
        
        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.setupPPGCanvas();
        this.loadHistory();
    }

    setupEventListeners() {
        document.getElementById('startBtn').addEventListener('click', () => this.startReading());
        document.getElementById('stopBtn').addEventListener('click', () => this.stopReading());
        document.getElementById('saveBtn').addEventListener('click', () => this.saveReading());
        document.getElementById('shareBtn').addEventListener('click', () => this.shareReading());
        document.getElementById('newReadingBtn').addEventListener('click', () => this.newReading());
    }

    setupPPGCanvas() {
        this.ppgCanvas.width = 300;
        this.ppgCanvas.height = 100;
        this.ppgCtx.strokeStyle = '#ff6b6b';
        this.ppgCtx.lineWidth = 2;
    }

    async startReading() {
        try {
            document.getElementById('loadingOverlay').style.display = 'flex';
            
            // Request camera access (rear camera preferred)
            const constraints = {
                video: {
                    facingMode: { ideal: 'environment' },
                    width: { ideal: 640 },
                    height: { ideal: 480 }
                }
            };

            this.stream = await navigator.mediaDevices.getUserMedia(constraints);
            this.video.srcObject = this.stream;
            
            // Wait for video to be ready
            await new Promise(resolve => {
                this.video.onloadedmetadata = resolve;
            });

            // Enable flashlight if possible
            const track = this.stream.getVideoTracks()[0];
            if (track.getCapabilities && track.getCapabilities().torch) {
                await track.applyConstraints({
                    advanced: [{ torch: true }]
                });
            }

            document.getElementById('loadingOverlay').style.display = 'none';
            document.querySelector('.camera-overlay').style.opacity = '0';
            document.getElementById('startBtn').style.display = 'none';
            document.getElementById('stopBtn').style.display = 'inline-flex';
            document.getElementById('resultsSection').style.display = 'block';

            this.isRecording = true;
            this.resetData();
            this.startPPGAnalysis();

        } catch (error) {
            console.error('Error accessing camera:', error);
            document.getElementById('loadingOverlay').style.display = 'none';
            alert('ไม่สามารถเข้าถึงกล้องได้ กรุณาอนุญาตการใช้กล้องเพื่อวิเคราะห์ PPG Signal');
        }
    }

    stopReading() {
        this.isRecording = false;
        
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }

        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
        }

        document.querySelector('.camera-overlay').style.opacity = '1';
        document.getElementById('startBtn').style.display = 'inline-flex';
        document.getElementById('stopBtn').style.display = 'none';
    }

    resetData() {
        this.ppgData = [];
        this.heartRateData = [];
        this.timestamps = [];
        this.lastBeatTime = 0;
        this.beatCount = 0;
        this.currentBPM = 0;
        this.currentHRV = 0;
        this.currentStress = 0;
    }

    startPPGAnalysis() {
        const analyze = () => {
            if (!this.isRecording) return;

            // Capture frame from video
            this.canvas.width = this.video.videoWidth;
            this.canvas.height = this.video.videoHeight;
            this.ctx.drawImage(this.video, 0, 0);

            // Extract PPG signal
            const ppgValue = this.extractPPGSignal();
            const timestamp = Date.now();

            this.ppgData.push(ppgValue);
            this.timestamps.push(timestamp);

            // Keep only recent data
            if (this.ppgData.length > this.windowSize) {
                this.ppgData.shift();
                this.timestamps.shift();
            }

            // Analyze if we have enough data
            if (this.ppgData.length >= 60) { // 2 seconds of data
                this.analyzeHeartRate();
                this.updateDisplay();
            }

            this.drawPPGGraph();
            this.animationId = requestAnimationFrame(analyze);
        };

        analyze();
    }

    extractPPGSignal() {
        const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        const data = imageData.data;
        
        let redSum = 0;
        let greenSum = 0;
        let blueSum = 0;
        let pixelCount = 0;

        // Sample from center region (where finger should be)
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const sampleRadius = Math.min(this.canvas.width, this.canvas.height) / 4;

        for (let y = centerY - sampleRadius; y < centerY + sampleRadius; y += 4) {
            for (let x = centerX - sampleRadius; x < centerX + sampleRadius; x += 4) {
                if (x >= 0 && x < this.canvas.width && y >= 0 && y < this.canvas.height) {
                    const index = (y * this.canvas.width + x) * 4;
                    redSum += data[index];
                    greenSum += data[index + 1];
                    blueSum += data[index + 2];
                    pixelCount++;
                }
            }
        }

        if (pixelCount === 0) return 0;

        // Use green channel for PPG (most sensitive to blood volume changes)
        const avgGreen = greenSum / pixelCount;
        return avgGreen;
    }

    analyzeHeartRate() {
        if (this.ppgData.length < 60) return;

        // Apply bandpass filter (0.8-3.0 Hz for 50-180 BPM)
        const filteredData = this.bandpassFilter(this.ppgData, 0.8, 3.0, this.sampleRate);
        
        // Find peaks
        const peaks = this.findPeaks(filteredData);
        
        if (peaks.length >= 2) {
            // Calculate BPM from recent peaks
            const recentPeaks = peaks.slice(-5); // Last 5 peaks
            if (recentPeaks.length >= 2) {
                const intervals = [];
                for (let i = 1; i < recentPeaks.length; i++) {
                    const interval = (this.timestamps[recentPeaks[i]] - this.timestamps[recentPeaks[i-1]]) / 1000;
                    intervals.push(interval);
                }
                
                const avgInterval = intervals.reduce((a, b) => a + b) / intervals.length;
                this.currentBPM = Math.round(60 / avgInterval);
                
                // Calculate HRV (RMSSD)
                if (intervals.length >= 2) {
                    const differences = [];
                    for (let i = 1; i < intervals.length; i++) {
                        differences.push(Math.pow(intervals[i] - intervals[i-1], 2));
                    }
                    this.currentHRV = Math.sqrt(differences.reduce((a, b) => a + b) / differences.length) * 1000;
                }
            }
        }

        // Calculate stress level based on HRV
        this.calculateStressLevel();
        
        // Generate aura based on heart rate and HRV
        this.generateAura();
    }

    bandpassFilter(data, lowFreq, highFreq, sampleRate) {
        // Simple bandpass filter implementation
        const nyquist = sampleRate / 2;
        const low = lowFreq / nyquist;
        const high = highFreq / nyquist;
        
        // Apply simple moving average for low-pass
        const filtered = [];
        const windowSize = Math.floor(sampleRate / (2 * highFreq));
        
        for (let i = 0; i < data.length; i++) {
            let sum = 0;
            let count = 0;
            
            for (let j = Math.max(0, i - windowSize); j <= Math.min(data.length - 1, i + windowSize); j++) {
                sum += data[j];
                count++;
            }
            
            filtered[i] = sum / count;
        }
        
        return filtered;
    }

    findPeaks(data) {
        const peaks = [];
        const threshold = this.calculateThreshold(data);
        
        for (let i = 1; i < data.length - 1; i++) {
            if (data[i] > data[i-1] && data[i] > data[i+1] && data[i] > threshold) {
                // Check minimum distance between peaks
                if (peaks.length === 0 || i - peaks[peaks.length - 1] > this.sampleRate * 0.4) {
                    peaks.push(i);
                }
            }
        }
        
        return peaks;
    }

    calculateThreshold(data) {
        const sorted = [...data].sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)];
        const q3 = sorted[Math.floor(sorted.length * 0.75)];
        return median + (q3 - median) * 0.5;
    }

    calculateStressLevel() {
        if (this.currentHRV > 0) {
            // Higher HRV generally indicates lower stress
            if (this.currentHRV > 50) {
                this.currentStress = Math.max(0, 30 - this.currentHRV * 0.3);
            } else {
                this.currentStress = Math.min(100, 70 + (50 - this.currentHRV) * 0.6);
            }
        } else {
            this.currentStress = 50; // Default moderate stress
        }
    }

    generateAura() {
        const bpm = this.currentBPM;
        const hrv = this.currentHRV;
        const stress = this.currentStress;
        
        // Aura color mapping based on heart rate and stress
        let auraColor, auraName, auraDescription;
        
        if (stress < 20) {
            // Low stress - peaceful colors
            if (bpm < 70) {
                auraColor = 'aura-blue';
                auraName = 'สีน้ำเงิน - สงบ';
                auraDescription = 'การทำงานของระบบประสาทพาราซิมพาเธติก (Parasympathetic Dominance)';
            } else {
                auraColor = 'aura-green';
                auraName = 'สีเขียว - สมดุล';
                auraDescription = 'สถานะสมดุลของระบบประสาทอัตโนมัติ (Autonomic Balance)';
            }
        } else if (stress < 50) {
            // Moderate stress
            if (bpm < 80) {
                auraColor = 'aura-purple';
                auraName = 'สีม่วง - ปัญญา';
                auraDescription = 'สถานะ Vagal Tone สูง และ Alpha Brain Waves';
            } else {
                auraColor = 'aura-yellow';
                auraName = 'สีเหลือง - กระตือรือร้น';
                auraDescription = 'สมดุลของ Serotonin และ Dopamine ในระดับที่เหมาะสม';
            }
        } else {
            // High stress - energetic colors
            if (bpm > 100) {
                auraColor = 'aura-red';
                auraName = 'สีแดง - พลังแรง';
                auraDescription = 'สะท้อนสถานะการทำงานของระบบประสาทซิมพาเธติก (Sympathetic Activation)';
            } else {
                auraColor = 'aura-orange';
                auraName = 'สีส้ม - ความร้อนแรง';
                auraDescription = 'แสดงถึงการเพิ่มขึ้นของ Catecholamine และ Cortisol';
            }
        }
        
        // Special cases
        if (hrv > 80) {
            auraColor = 'aura-white';
            auraName = 'สีขาว - บริสุทธิ์';
            auraDescription = 'สถานะสมดุลที่สมบูรณ์ของระบบหัวใจและประสาท';
        } else if (bpm > 120) {
            auraColor = 'aura-pink';
            auraName = 'สีชมพู - ความรัก';
            auraDescription = 'การเพิ่มขึ้นของ Oxytocin และ Endorphins';
        }
        
        this.currentAura = {
            color: auraColor,
            name: auraName,
            description: auraDescription,
            bpm: bpm,
            hrv: hrv,
            stress: stress
        };
    }

    updateDisplay() {
        // Update BPM
        document.getElementById('bpmValue').textContent = this.currentBPM || '--';
        
        // Update heart animation speed
        const heartAnimation = document.getElementById('heartAnimation');
        if (this.currentBPM > 0) {
            const duration = 60 / this.currentBPM;
            heartAnimation.style.animationDuration = `${duration}s`;
        }
        
        // Update HRV stats with scientific context
        document.getElementById('stressLevel').textContent = `${Math.round(this.currentStress)}% (${this.currentStress > 60 ? 'Sympathetic' : 'Parasympathetic'})`;
        document.getElementById('balanceLevel').textContent = this.currentHRV > 40 ? 'ดี (High Vagal)' : this.currentHRV > 20 ? 'ปานกลาง (Moderate)' : 'ต่ำ (Low Vagal)';
        document.getElementById('energyLevel').textContent = this.currentBPM > 80 ? 'สูง (Beta Waves)' : this.currentBPM > 60 ? 'ปานกลาง (Alpha)' : 'ต่ำ (Theta)';
        
        // Update aura display
        if (this.currentAura) {
            const auraColor = document.getElementById('auraColor');
            const auraText = document.getElementById('auraText');
            const interpretationText = document.getElementById('interpretationText');
            
            auraColor.className = `aura-color ${this.currentAura.color}`;
            auraText.textContent = this.currentAura.name;
            
            // Show interpretation based on scientific data
            interpretationText.innerHTML = `
                <strong>การวิเคราะห์ทางวิทยาศาสตร์:</strong><br>
                • อัตราการเต้นหัวใจ: ${this.getHeartRateStatus(this.currentBPM)}<br>
                • ความแปรปรวนหัวใจ: ${this.getHRVStatus(this.currentHRV)}<br>
                • ระดับความเครียด: ${this.getStressStatus(this.currentStress)}<br>
                • สีออร่าที่สะท้อน: ${this.currentAura.description}
            `;
        }
    }

    drawPPGGraph() {
        if (this.ppgData.length < 2) return;
        
        this.ppgCtx.clearRect(0, 0, this.ppgCanvas.width, this.ppgCanvas.height);
        
        // Draw grid
        this.ppgCtx.strokeStyle = 'rgba(255,255,255,0.1)';
        this.ppgCtx.lineWidth = 1;
        for (let i = 0; i < this.ppgCanvas.width; i += 30) {
            this.ppgCtx.beginPath();
            this.ppgCtx.moveTo(i, 0);
            this.ppgCtx.lineTo(i, this.ppgCanvas.height);
            this.ppgCtx.stroke();
        }
        
        // Draw PPG signal
        this.ppgCtx.strokeStyle = '#ff6b6b';
        this.ppgCtx.lineWidth = 2;
        this.ppgCtx.beginPath();
        
        const dataToShow = this.ppgData.slice(-100); // Show last 100 points
        const xStep = this.ppgCanvas.width / (dataToShow.length - 1);
        
        // Normalize data
        const min = Math.min(...dataToShow);
        const max = Math.max(...dataToShow);
        const range = max - min || 1;
        
        for (let i = 0; i < dataToShow.length; i++) {
            const x = i * xStep;
            const y = this.ppgCanvas.height - ((dataToShow[i] - min) / range) * this.ppgCanvas.height;
            
            if (i === 0) {
                this.ppgCtx.moveTo(x, y);
            } else {
                this.ppgCtx.lineTo(x, y);
            }
        }
        
        this.ppgCtx.stroke();
    }

    saveReading() {
        if (!this.currentAura) {
            alert('ยังไม่มีข้อมูลการวัดที่จะบันทึก');
            return;
        }
        
        const reading = {
            timestamp: new Date().toISOString(),
            bpm: this.currentBPM,
            hrv: this.currentHRV,
            stress: this.currentStress,
            aura: this.currentAura,
            scientificData: {
                autonomicBalance: this.currentStress < 30 ? 'Parasympathetic' : this.currentStress > 60 ? 'Sympathetic' : 'Balanced',
                vagalTone: this.currentHRV > 50 ? 'High' : this.currentHRV > 30 ? 'Moderate' : 'Low'
            }
        };
        
        let history = JSON.parse(localStorage.getItem('auraReadings') || '[]');
        history.unshift(reading);
        history = history.slice(0, 10); // Keep only last 10 readings
        
        localStorage.setItem('auraReadings', JSON.stringify(history));
        this.loadHistory();
        
        alert('บันทึกผลการวัดพร้อมข้อมูลทางวิทยาศาสตร์เรียบร้อยแล้ว! 💾🧬');
    }

    shareReading() {
        if (!this.currentAura) {
            alert('ยังไม่มีข้อมูลการวัดที่จะแชร์');
            return;
        }
        
        const shareText = `🔮 ออร่าของฉัน: ${this.currentAura.name}\n💓 อัตราการเต้นหัวใจ: ${this.currentBPM} BPM\n🧠 สถานะทางวิทยาศาสตร์: ${this.currentAura.description}\n\n#HeartRateAura #ออร่าหัวใจ #ScientificAura`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Heart Rate Aura Reader',
                text: shareText
            });
        } else {
            // Fallback - copy to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                alert('คัดลอกข้อความแล้ว! สามารถนำไปแชร์ได้ 📤');
            });
        }
    }

    newReading() {
        this.stopReading();
        document.getElementById('resultsSection').style.display = 'none';
        this.resetData();
    }

    getHeartRateStatus(bpm) {
        if (bpm < 60) return 'ต่ำกว่าปกติ (Bradycardia) - Parasympathetic Dominance';
        if (bpm > 100) return 'สูงกว่าปกติ (Tachycardia) - Sympathetic Activation';
        return 'ปกติ (Normal Range) - Balanced ANS';
    }

    getHRVStatus(hrv) {
        if (hrv > 50) return 'ดีมาก (Excellent) - High Vagal Tone';
        if (hrv > 30) return 'ดี (Good) - Moderate Vagal Activity';
        if (hrv > 20) return 'ปานกลาง (Fair) - Low Vagal Activity';
        return 'ต่ำ (Poor) - Sympathetic Dominance';
    }

    getStressStatus(stress) {
        if (stress < 30) return 'ต่ำ (Low Stress) - Parasympathetic State';
        if (stress < 60) return 'ปานกลาง (Moderate Stress) - Mixed ANS Activity';
        return 'สูง (High Stress) - Sympathetic Overdrive';
    }

    loadHistory() {
        const history = JSON.parse(localStorage.getItem('auraReadings') || '[]');
        const historyList = document.getElementById('historyList');
        
        if (history.length === 0) {
            historyList.innerHTML = '<p class="no-history">ยังไม่มีประวัติการวัด</p>';
            return;
        }
        
        historyList.innerHTML = history.map(reading => {
            const date = new Date(reading.timestamp).toLocaleString('th-TH');
            return `
                <div class="history-item">
                    <div>
                        <div style="font-weight: bold;">${reading.aura.name}</div>
                        <div style="font-size: 12px; opacity: 0.8;">${date}</div>
                    </div>
                    <div style="text-align: right;">
                        <div>${reading.bpm} BPM</div>
                        <div style="font-size: 12px; opacity: 0.8;">HRV: ${Math.round(reading.hrv)}ms</div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🧬 Heart Rate Aura Reader - Scientific Edition Initialized');
    new HeartRateAuraReader();
});

// Service Worker registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('🧬 Scientific Aura Reader SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}