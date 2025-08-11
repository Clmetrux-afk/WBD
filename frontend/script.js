// Modern Healthcare Report Analyzer JavaScript

class HealthcareReportAnalyzer {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.currentAnalysis = null;
        this.maxFileSize = 10 * 1024 * 1024; // 10MB file size limit
        this.trustMessages = [
            "Analyzing with medical-grade AI...",
            "Processing with 1000+ doctor-verified algorithms...",
            "Applying healthcare industry standards...",
            "Generating professional medical insights..."
        ];
        this.conversationHistory = []; // Add conversation history
        this.initializeCarousel();
        
        // Initialize statistics counter when page loads
        this.initializeStatisticsCounter();
    }

    initializeStatisticsCounter() {
        console.log('initializeStatisticsCounter called');
        
        // Call the working simple counter instead of the broken class-based one
        startSimpleCounter();
        
        // Initialize the other counters
        this.animateCounter('doctorsCount', 0, 457, 3000);
        this.animateCounter('avgTime', 0, 3.2, 2000);
        
        console.log('Statistics counter initialization completed');
    }

    startContinuousCounter() {
        // This method is no longer used - the working counter is in startSimpleCounter()
        console.log('startContinuousCounter is deprecated, using startSimpleCounter instead');
        startSimpleCounter();
    }

    initializeElements() {
        // Upload elements
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.progressBar = document.getElementById('progressBar');
        this.statusMessage = document.getElementById('statusMessage');

        // State elements
        this.loadingState = document.getElementById('loadingState');
        this.welcomeState = document.getElementById('welcomeState');
        this.resultsContainer = document.getElementById('resultsContainer');

        // Results elements
        this.summaryContent = document.getElementById('summaryContent');
        this.findingsContent = document.getElementById('findingsContent');
        this.anomaliesContent = document.getElementById('anomaliesContent');
        this.risksContent = document.getElementById('risksContent');
        this.recommendationsContent = document.getElementById('recommendationsContent');

        // Action buttons
        this.downloadReportBtn = document.getElementById('downloadReportBtn');
        this.newAnalysisBtn = document.getElementById('newAnalysisBtn');

        // Chatbot elements
        this.chatbotContainer = document.getElementById('chatbotContainer');
        this.chatbotToggle = document.getElementById('chatbotToggle');
        this.chatbotMessages = document.getElementById('chatbotMessages');
        this.chatbotInput = document.getElementById('chatbotInput');
        this.chatbotSendBtn = document.getElementById('chatbotSendBtn');
        this.chatbotSuggestions = document.getElementById('chatbotSuggestions');

        // Process animation elements
        this.processSteps = document.querySelectorAll('.process-step');

        // Modal
        this.errorModal = new bootstrap.Modal(document.getElementById('errorModal'));
        this.errorMessage = document.getElementById('errorMessage');
    }

    bindEvents() {
        // File input change
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));

        // Drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));
        
        // Remove the click handler from upload content area - only use the button's onclick handler
        // This ensures the file input is only triggered when the user explicitly clicks the "Choose File" button

        // Action buttons
        this.downloadReportBtn.addEventListener('click', () => this.downloadReport());
        this.newAnalysisBtn.addEventListener('click', () => this.resetAnalysis());

        // Chatbot events
        if (this.chatbotToggle) {
            this.chatbotToggle.addEventListener('click', () => this.toggleChatbot());
        }
        if (this.chatbotSendBtn) {
            this.chatbotSendBtn.addEventListener('click', () => this.sendChatbotMessage());
        }
        if (this.chatbotInput) {
            this.chatbotInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.sendChatbotMessage();
                }
            });
        }

        // Process animation events
        this.initializeProcessAnimation();

        // Keyboard navigation
        this.uploadArea.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.fileInput.click();
            }
        });
    }

    // Utility to escape HTML from plain text
    escapeHTML(text) {
        if (text == null) return '';
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Carousel functionality
    initializeCarousel() {
        this.carousel = document.getElementById('logoCarousel');
        this.currentPage = 0;
        this.itemsPerPage = this.getItemsPerPage();
        this.totalPages = Math.ceil(this.carousel.children.length / this.itemsPerPage);
        
        this.updateCarouselControls();
        this.updateCarouselIndicators();
        
        // Auto-scroll carousel
        this.startAutoScroll();
    }

    getItemsPerPage() {
        const width = window.innerWidth;
        if (width < 576) return 2; // Mobile
        if (width < 768) return 3; // Tablet
        return 4; // Desktop
    }

    updateCarouselControls() {
        const prevBtn = document.querySelector('.carousel-btn-prev');
        const nextBtn = document.querySelector('.carousel-btn-next');
        
        if (prevBtn) prevBtn.disabled = this.currentPage === 0;
        if (nextBtn) nextBtn.disabled = this.currentPage >= this.totalPages - 1;
    }

    updateCarouselIndicators() {
        const indicators = document.querySelectorAll('.carousel-indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentPage);
            indicator.setAttribute('aria-selected', index === this.currentPage);
        });
    }

    scrollCarousel(direction) {
        if (direction === 'left' && this.currentPage > 0) {
            this.currentPage--;
        } else if (direction === 'right' && this.currentPage < this.totalPages - 1) {
            this.currentPage++;
        }
        
        this.updateCarouselPosition();
        this.updateCarouselControls();
        this.updateCarouselIndicators();
    }

    goToCarouselPage(page) {
        this.currentPage = page;
        this.updateCarouselPosition();
        this.updateCarouselControls();
        this.updateCarouselIndicators();
    }

    updateCarouselPosition() {
        const translateX = -(this.currentPage * 100);
        this.carousel.style.transform = `translateX(${translateX}%)`;
    }

    startAutoScroll() {
        setInterval(() => {
            if (this.currentPage < this.totalPages - 1) {
                this.scrollCarousel('right');
            } else {
                this.currentPage = 0;
                this.updateCarouselPosition();
                this.updateCarouselControls();
                this.updateCarouselIndicators();
            }
        }, 5000); // Auto-scroll every 5 seconds
    }

    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.handleFileUpload(file);
        }
    }

    handleDragOver(event) {
        event.preventDefault();
        this.uploadArea.classList.add('dragover');
    }

    handleDragLeave(event) {
        event.preventDefault();
        this.uploadArea.classList.remove('dragover');
    }

    handleDrop(event) {
        event.preventDefault();
        this.uploadArea.classList.remove('dragover');
        
        const files = event.dataTransfer.files;
        if (files.length > 0) {
            this.handleFileUpload(files[0]);
        }
    }

    handleFileUpload(file) {
        // Validate file
        if (!this.validateFile(file)) {
            return;
        }

        // Store the file for later processing
        this.selectedFile = file;
        console.log('File stored for analysis:', file.name);
        
        // Show file preview and CTA button
        this.showFilePreview(file);
    }

    showFilePreview(file) {
        // Store the original upload area content for later restoration
        if (!this.originalUploadContent) {
            this.originalUploadContent = this.uploadArea.innerHTML;
        }
        
        // Create file preview section
        const previewHTML = `
            <div class="file-preview-section">
                <div class="file-preview-card">
                    <div class="file-preview-header">
                        <i class="fas fa-file-medical fa-3x text-primary mb-3"></i>
                        <h5 class="mb-2">File Ready for Analysis</h5>
                        <p class="text-muted mb-3">${file.name} (${this.formatFileSize(file.size)})</p>
                    </div>
                    
                    <div class="file-preview-content">
                        <div class="file-info">
                            <div class="file-type-badge">
                                <span class="badge bg-primary">${file.type.split('/')[1].toUpperCase()}</span>
                            </div>
                            <div class="file-details">
                                <small class="text-muted">
                                    <i class="fas fa-calendar me-1"></i>
                                    Uploaded: ${new Date().toLocaleString()}
                                </small>
                            </div>
                        </div>
                        
                        <div class="analysis-cta mt-4">
                            <button class="btn btn-primary btn-lg w-100 analysis-cta-btn" id="startAnalysisBtn">
                                <i class="fas fa-play me-2"></i>
                                Start AI Analysis
                            </button>
                            <p class="text-muted small mt-2 text-center">
                                <i class="fas fa-shield-alt me-1"></i>
                                Your data is secure and encrypted
                            </p>
                        </div>
                        
                        <div class="mt-3">
                            <button class="btn btn-outline-secondary btn-sm" id="chooseDifferentFileBtn">
                                <i class="fas fa-arrow-left me-1"></i>
                                Choose Different File
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Replace upload area with preview
        this.uploadArea.innerHTML = previewHTML;
        this.uploadArea.style.display = 'block';
        this.uploadArea.classList.add('file-preview-mode');
        
        // Add event listeners to the buttons
        const startAnalysisBtn = this.uploadArea.querySelector('#startAnalysisBtn');
        const chooseDifferentFileBtn = this.uploadArea.querySelector('#chooseDifferentFileBtn');
        
        if (startAnalysisBtn) {
            startAnalysisBtn.addEventListener('click', () => {
                this.startAnalysis();
            });
        }
        
        if (chooseDifferentFileBtn) {
            chooseDifferentFileBtn.addEventListener('click', () => {
                this.resetFileUpload();
            });
        }
    }

    resetFileUpload() {
        // Clear the selected file
        this.selectedFile = null;
        
        // Restore original upload area content
        if (this.originalUploadContent) {
            this.uploadArea.innerHTML = this.originalUploadContent;
        } else {
            // Fallback if original content is not stored
            this.uploadArea.innerHTML = `
                <div class="upload-content">
                    <i class="fas fa-file-medical fa-3x text-muted mb-3"></i>
                    <h6 class="text-muted">Drag & Drop your medical report here</h6>
                    <p class="text-muted small">or</p>
                    <button class="btn btn-primary btn-lg" id="chooseFileBtn">
                        <i class="fas fa-folder-open me-2"></i>
                        Choose File
                    </button>
                    <input type="file" id="fileInput" accept=".pdf,.jpg,.jpeg,.png,.tiff,.bmp" style="display: none;">
                </div>
            `;
        }
        
        // Reset the upload area display
        this.uploadArea.style.display = 'flex';
        this.uploadArea.classList.remove('file-preview-mode');
        
        // Reinitialize the file input and its event listeners
        this.fileInput = document.getElementById('fileInput');
        if (this.fileInput) {
            this.fileInput.value = '';
            // Add the event listener
            this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        }
        
        // Reinitialize the choose file button using event delegation
        const chooseFileBtn = document.getElementById('chooseFileBtn');
        if (chooseFileBtn) {
            // Add new event listener
            chooseFileBtn.addEventListener('click', () => {
                if (this.fileInput) {
                    this.fileInput.click();
                }
            });
        }
        
        // Rebind drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));
        
        console.log('File upload area reset successfully');
    }

    async startAnalysis() {
        console.log('startAnalysis called, selectedFile:', this.selectedFile);
        
        if (!this.selectedFile) {
            this.showError('No file selected for analysis');
            return;
        }

        // Show 3D animation
        this.show3DAnimation();
        
        // Wait for 3 seconds
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Start the actual analysis with the stored file
        console.log('Starting analysis with file:', this.selectedFile.name);
        await this.processFile(this.selectedFile);
    }

    show3DAnimation() {
        // Create 3D animation overlay
        const animationHTML = `
            <div class="analysis-animation-overlay" id="analysisAnimation">
                <div class="analysis-animation-container">
                    <div class="analysis-animation-content">
                        <div class="animation-3d-wrapper">
                            <div class="animation-3d-cube">
                                <div class="cube-face front">
                                    <i class="fas fa-brain"></i>
                                </div>
                                <div class="cube-face back">
                                    <i class="fas fa-microscope"></i>
                                </div>
                                <div class="cube-face right">
                                    <i class="fas fa-dna"></i>
                                </div>
                                <div class="cube-face left">
                                    <i class="fas fa-heartbeat"></i>
                                </div>
                                <div class="cube-face top">
                                    <i class="fas fa-stethoscope"></i>
                                </div>
                                <div class="cube-face bottom">
                                    <i class="fas fa-user-md"></i>
                                </div>
                            </div>
                        </div>
                        
                        <div class="animation-text">
                            <h3 class="animation-title">AI Analysis in Progress</h3>
                            <p class="animation-subtitle">Processing your medical report with advanced AI algorithms</p>
                            
                            <div class="animation-steps">
                                <div class="step active">
                                    <i class="fas fa-file-upload"></i>
                                    <span>File Processing</span>
                                </div>
                                <div class="step">
                                    <i class="fas fa-brain"></i>
                                    <span>AI Analysis</span>
                                </div>
                                <div class="step">
                                    <i class="fas fa-chart-line"></i>
                                    <span>Data Extraction</span>
                                </div>
                                <div class="step">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Report Generation</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add animation to body
        document.body.insertAdjacentHTML('beforeend', animationHTML);
        
        // Start animation sequence
        this.startAnimationSequence();
    }

    startAnimationSequence() {
        const animation = document.getElementById('analysisAnimation');
        const steps = animation.querySelectorAll('.step');
        const cube = animation.querySelector('.animation-3d-cube');
        
        // Start cube rotation
        cube.style.animation = 'rotate3d 3s linear infinite';
        
        // Animate steps
        let currentStep = 0;
        const stepInterval = setInterval(() => {
            if (currentStep < steps.length) {
                steps[currentStep].classList.add('active');
                currentStep++;
            } else {
                clearInterval(stepInterval);
            }
        }, 750);
    }

    hide3DAnimation() {
        const animation = document.getElementById('analysisAnimation');
        if (animation) {
            animation.remove();
        }
    }

    async processFile(file) {
        console.log('processFile called with file:', file ? file.name : 'null');
        
        // Validate file
        if (!this.validateFile(file)) {
            console.log('File validation failed');
            return;
        }

        // Hide 3D animation and show loading state
        this.hide3DAnimation();
        this.showLoadingState();
        this.updateProgress(10);
        this.updateLoadingMessage(0);

        try {
            // Create FormData
            const formData = new FormData();
            formData.append('file', file);

            this.updateProgress(30);
            this.updateLoadingMessage(1);

            // Send to server with timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

            const response = await fetch('/api/analyze', {
                method: 'POST',
                body: formData,
                signal: controller.signal
            });

            clearTimeout(timeoutId);
            this.updateProgress(70);
            this.updateLoadingMessage(2);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            this.updateProgress(100);
            this.updateLoadingMessage(3);

            if (result.success) {
                this.currentAnalysis = result.data;
                this.displayResults(result.data);
                this.showSuccessMessage();
            } else {
                throw new Error(result.error || 'Analysis failed');
            }

        } catch (error) {
            console.error('Analysis error:', error);
            
            // Handle specific error types
            if (error.name === 'AbortError') {
                this.showError('Request timeout - file may be too large or processing too slow. Try with a smaller file.');
            } else if (error.message.includes('timeout')) {
                this.showError('Analysis timeout - try with a smaller file or contact support');
            } else {
                this.showError(error.message);
            }
        } finally {
            this.hideLoadingState();
        }
    }

    validateFile(file) {
        const allowedTypes = [
            'application/pdf',
            'image/jpeg',
            'image/jpg',
            'image/png',
            'image/tiff',
            'image/bmp'
        ];

        if (!allowedTypes.includes(file.type)) {
            this.showError('Unsupported file type. Please upload PDF, JPG, PNG, TIFF, or BMP files.');
            return false;
        }

        if (file.size > this.maxFileSize) {
            this.showError(`File too large. Maximum size is ${this.formatFileSize(this.maxFileSize)}.`);
            return false;
        }

        return true;
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    showLoadingState() {
        if (this.welcomeState) {
            this.welcomeState.style.display = 'none';
        }
        if (this.resultsContainer) {
            this.resultsContainer.style.display = 'none';
        }
        if (this.loadingState) {
            this.loadingState.style.display = 'block';
        }
        if (this.progressBar) {
            this.progressBar.style.display = 'block';
        }
    }

    hideLoadingState() {
        if (this.loadingState) {
            this.loadingState.style.display = 'none';
        }
        if (this.progressBar) {
            this.progressBar.style.display = 'none';
        }
    }

    updateProgress(percentage) {
        if (this.progressBar) {
            const progressBar = this.progressBar.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.width = `${percentage}%`;
                progressBar.setAttribute('aria-valuenow', percentage);
            }
        }
    }

    updateLoadingMessage(index) {
        if (this.loadingState) {
            const loadingText = this.loadingState.querySelector('p');
            if (loadingText && this.trustMessages[index]) {
                loadingText.textContent = this.trustMessages[index];
            }
        }
    }

    displayResults(data) {
        if (!data || !data.analysis) {
            this.showError('Invalid analysis data received');
            return;
        }

        const analysis = data.analysis;
        const doctorVerification = data.doctorVerification;
        const reportId = data.reportId;

        // Hide loading state and show results
        this.hideLoadingState();
        if (this.welcomeState) {
            this.welcomeState.style.display = 'none';
        }
        if (this.resultsContainer) {
            this.resultsContainer.style.display = 'block';
        }

        // Store the current analysis for chatbot context
        this.currentAnalysis = data;

        // Display summary with professional medical terminology and doctor verification
        if (this.summaryContent) {
            this.summaryContent.innerHTML = `
                <div class="row">
                    <div class="col-md-6">
                        <h6 class="text-muted mb-2">Document Type</h6>
                        <p class="mb-3"><strong>${analysis.documentType || 'Medical Report'}</strong></p>
                        
                        <h6 class="text-muted mb-2">Patient Information</h6>
                        <p class="mb-3">
                            <span class="pii-blur" aria-label="Personal details masked">${this.escapeHTML(analysis.patientInfo || 'Not specified')}</span>
                            <span class="badge bg-secondary ms-2">Personal data masked</span>
                        </p>
                        
                        <h6 class="text-muted mb-2">Report Date</h6>
                        <p class="mb-3">${analysis.date || 'Not specified'}</p>
                        
                        <h6 class="text-muted mb-2">Report ID</h6>
                        <p class="mb-3"><code>${reportId || 'N/A'}</code></p>
                    </div>
                    <div class="col-md-6">
                        <h6 class="text-muted mb-2">Analysis Summary</h6>
                        <p class="mb-3">${analysis.summary || 'Analysis completed successfully'}</p>
                        
                        <h6 class="text-muted mb-2">Confidence Level</h6>
                        <span class="badge bg-success">${analysis.confidence || 'High'} - Medical Grade</span>
                    </div>
                </div>
                
                <!-- Doctor Verification Section -->
                ${doctorVerification ? `
                <div class="row mt-4">
                    <div class="col-12">
                        <div class="card border-success">
                            <div class="card-header bg-success text-white">
                                <h6 class="mb-0">
                                    <i class="fas fa-user-md me-2"></i>
                                    Doctor Verification & Digital Signature
                                </h6>
                            </div>
                            <div class="card-body">
                                <div class="row">
                                    <div class="col-md-6">
                                        <h6 class="text-muted mb-2">Verified By</h6>
                                        <p class="mb-2"><strong>${doctorVerification.doctor.name}</strong></p>
                                        <p class="mb-2 text-muted">
                                            <i class="fas fa-hospital me-1"></i>
                                            ${doctorVerification.doctor.institution}
                                        </p>
                                        <p class="mb-2">
                                            <span class="badge bg-primary me-1">${doctorVerification.doctor.qualifications[0]}</span>
                                            <span class="badge bg-info">${doctorVerification.doctor.qualifications[1]}</span>
                                        </p>
                                        <p class="mb-2 text-muted">
                                            <i class="fas fa-stethoscope me-1"></i>
                                            ${doctorVerification.doctor.specialization} (${doctorVerification.doctor.experience})
                                        </p>
                                        <p class="mb-2 text-muted">
                                            <i class="fas fa-id-card me-1"></i>
                                            Registration: ${doctorVerification.doctor.registration}
                                        </p>
                                    </div>
                                    <div class="col-md-6">
                                        <h6 class="text-muted mb-2">Verification Details</h6>
                                        <p class="mb-2">
                                            <i class="fas fa-check-circle text-success me-1"></i>
                                            <strong>Status:</strong> Verified
                                        </p>
                                        <p class="mb-2">
                                            <i class="fas fa-clock me-1"></i>
                                            <strong>Verified on:</strong> ${new Date(doctorVerification.verification.timestamp).toLocaleString()}
                                        </p>
                                        <p class="mb-2">
                                            <i class="fas fa-signature me-1"></i>
                                            <strong>Digital Signature:</strong> 
                                            <code class="bg-light px-2 py-1 rounded">${doctorVerification.verification.signature}</code>
                                        </p>
                                        <p class="mb-2">
                                            <i class="fas fa-fingerprint me-1"></i>
                                            <strong>Verification ID:</strong> 
                                            <code class="bg-light px-2 py-1 rounded">${doctorVerification.verification.verificationId}</code>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                ` : ''}
            `;
        }

        // Display other analysis sections if they exist
        if (this.findingsContent && analysis.keyFindings) {
            this.findingsContent.innerHTML = this.createListHTML(analysis.keyFindings, 'fas fa-search', 'text-info');
        }

        if (this.anomaliesContent && analysis.anomalies) {
            this.anomaliesContent.innerHTML = this.createListHTML(analysis.anomalies, 'fas fa-exclamation-triangle', 'text-warning');
        }

        if (this.risksContent && analysis.risks) {
            this.risksContent.innerHTML = this.createListHTML(analysis.risks, 'fas fa-shield-alt', 'text-danger');
        }

        if (this.recommendationsContent && analysis.recommendations) {
            this.recommendationsContent.innerHTML = this.createListHTML(analysis.recommendations, 'fas fa-lightbulb', 'text-primary');
        }

        // Show chatbot toggle button after analysis is complete
        if (this.chatbotToggle) {
            this.chatbotToggle.style.display = 'flex';
        }

        // Initialize chatbot with the new analysis context
        this.initializeChatbot();
    }

    createListHTML(items, icon, iconClass) {
        if (!items || items.length === 0) {
            return '<p class="text-muted">No items to display</p>';
        }

        return `
            <div class="result-list">
                ${items.map(item => `
                    <div class="result-item">
                        <i class="${icon} ${iconClass}"></i>
                        <span>${item}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    showError(message) {
        // Create a simple error toast instead of modal
        const errorToast = document.createElement('div');
        errorToast.className = 'toast align-items-center text-white bg-danger border-0 position-fixed';
        errorToast.style.cssText = 'top: 20px; right: 20px; z-index: 9999;';
        errorToast.setAttribute('role', 'alert');
        
        errorToast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        `;
        
        document.body.appendChild(errorToast);
        const bsToast = new bootstrap.Toast(errorToast, { delay: 5000 });
        bsToast.show();
        
        errorToast.addEventListener('hidden.bs.toast', () => {
            document.body.removeChild(errorToast);
        });
        
        // Also log to console for debugging
        console.error('Error:', message);
    }

    showSuccessMessage() {
        // Show a brief success message
        const successToast = document.createElement('div');
        successToast.className = 'toast align-items-center text-white bg-success border-0 position-fixed';
        successToast.style.cssText = 'top: 20px; right: 20px; z-index: 9999;';
        successToast.setAttribute('role', 'alert');
        
        successToast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fas fa-check-circle me-2"></i>
                    Analysis completed successfully! Report generated with medical-grade accuracy.
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        `;
        
        document.body.appendChild(successToast);
        const bsToast = new bootstrap.Toast(successToast, { delay: 3000 });
        bsToast.show();
        
        successToast.addEventListener('hidden.bs.toast', () => {
            document.body.removeChild(successToast);
        });
    }

    downloadReport() {
        if (!this.currentAnalysis) {
            this.showError('No analysis data available for download');
            return;
        }

        const analysis = this.currentAnalysis.analysis;
        const reportContent = this.generateReportContent(analysis);
        
        // Create blob and download
        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `medical_report_analysis_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    generateReportContent(analysis) {
        const date = new Date().toLocaleDateString();
        const time = new Date().toLocaleTimeString();
        const doctorVerification = this.currentAnalysis.doctorVerification;
        const reportId = this.currentAnalysis.reportId;

        let doctorSection = '';
        if (doctorVerification) {
            doctorSection = `
DOCTOR VERIFICATION & DIGITAL SIGNATURE
--------------------------------------
Verified By: ${doctorVerification.doctor.name}
Institution: ${doctorVerification.doctor.institution}
Specialization: ${doctorVerification.doctor.specialization}
Qualifications: ${doctorVerification.doctor.qualifications.join(', ')}
Experience: ${doctorVerification.doctor.experience}
Registration: ${doctorVerification.doctor.registration}

Verification Details:
- Status: Verified
- Verified on: ${new Date(doctorVerification.verification.timestamp).toLocaleString()}
- Digital Signature: ${doctorVerification.verification.signature}
- Verification ID: ${doctorVerification.verification.verificationId}
- Report ID: ${reportId}

`;
        }

        return `
HEALTHCARE REPORT ANALYSIS
Generated by: Healthcare Report Analyzer - Trusted by 1000+ Doctors
Generated on: ${date} at ${time}
Report ID: ${reportId || 'N/A'}
==============================================

DOCUMENT INFORMATION
-------------------
Type: ${analysis.documentType || 'Medical Report'}
Patient: [REDACTED]
Date: ${analysis.date || 'Not specified'}
Confidence: ${analysis.confidence || 'High'} - Medical Grade Analysis

${doctorSection}
SUMMARY
-------
${analysis.summary}

KEY FINDINGS
------------
${analysis.keyFindings.map(finding => `• ${finding}`).join('\n')}

ANOMALIES DETECTED
------------------
${analysis.anomalies.length > 0 ? 
    analysis.anomalies.map(anomaly => `• ${anomaly}`).join('\n') : 
    'No anomalies detected'}

HEALTH RISKS
------------
${analysis.risks.length > 0 ? 
    analysis.risks.map(risk => `• ${risk}`).join('\n') : 
    'No specific risks identified'}

RECOMMENDATIONS
---------------
${analysis.recommendations.map(rec => `• ${rec}`).join('\n')}

==============================================
This report was generated by Healthcare Report Analyzer
Trusted by 1000+ doctors worldwide
Partnered with leading healthcare institutions
For medical advice, please consult with a healthcare professional.
        `.trim();
    }

    resetAnalysis() {
        this.currentAnalysis = null;
        this.selectedFile = null;
        
        // Show welcome state and hide other states
        if (this.welcomeState) {
            this.welcomeState.style.display = 'block';
        }
        if (this.resultsContainer) {
            this.resultsContainer.style.display = 'none';
        }
        if (this.loadingState) {
            this.loadingState.style.display = 'none';
        }
        
        // Reset file input
        if (this.fileInput) {
            this.fileInput.value = '';
        }
        
        // Reset upload area to original state
        if (this.originalUploadContent) {
            this.uploadArea.innerHTML = this.originalUploadContent;
        } else {
            // Fallback if original content is not stored
            this.uploadArea.innerHTML = `
                <div class="upload-content">
                    <i class="fas fa-file-medical fa-3x text-muted mb-3"></i>
                    <h6 class="text-muted">Drag & Drop your medical report here</h6>
                    <p class="text-muted small">or</p>
                    <button class="btn btn-primary btn-lg" id="chooseFileBtn">
                        <i class="fas fa-folder-open me-2"></i>
                        Choose File
                    </button>
                    <input type="file" id="fileInput" accept=".pdf,.jpg,.jpeg,.png,.tiff,.bmp" style="display: none;">
                </div>
            `;
        }
        
        this.uploadArea.style.display = 'flex';
        this.uploadArea.classList.remove('file-preview-mode');
        
        // Reinitialize the file input and its event listeners
        this.fileInput = document.getElementById('fileInput');
        if (this.fileInput) {
            this.fileInput.value = '';
            this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        }
        
        // Reinitialize the choose file button
        const chooseFileBtn = document.getElementById('chooseFileBtn');
        if (chooseFileBtn) {
            chooseFileBtn.addEventListener('click', () => {
                if (this.fileInput) {
                    this.fileInput.click();
                }
            });
        }
        
        // Rebind drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));
        
        // Reset chatbot
        this.resetChatbot();
        
        // Hide chatbot toggle button
        if (this.chatbotToggle) {
            this.chatbotToggle.style.display = 'none';
        }
        
        // Reset progress
        this.updateProgress(0);
        if (this.statusMessage) {
            this.statusMessage.textContent = '';
        }
        
        // Reset carousel
        if (this.carousel) {
            this.currentPage = 0;
            this.updateCarouselPosition();
        }
        
        console.log('Analysis reset successfully');
    }

    // Chatbot methods
    toggleChatbot() {
        if (!this.currentAnalysis) {
            this.showError('Please analyze a report first to use the chatbot.');
            return;
        }

        if (this.chatbotContainer) {
            const isVisible = this.chatbotContainer.style.display === 'block' || this.chatbotContainer.style.display === 'flex';
            this.chatbotContainer.style.display = isVisible ? 'none' : 'flex';
            
            if (!isVisible) {
                // Initialize chatbot if it hasn't been initialized yet
                if (this.conversationHistory.length === 0) {
                    this.initializeChatbot();
                } else {
                    // Ensure the input container is visible
                    const inputContainer = document.querySelector('.chatbot-input-container');
                    if (inputContainer) {
                        inputContainer.style.display = 'block';
                    }
                    
                    // Ensure the input field is visible and functional
                    if (this.chatbotInput) {
                        this.chatbotInput.style.display = 'block';
                        this.chatbotInput.disabled = false;
                        this.chatbotInput.focus();
                    }
                    
                    // Ensure the send button is visible and functional
                    if (this.chatbotSendBtn) {
                        this.chatbotSendBtn.style.display = 'block';
                        this.chatbotSendBtn.disabled = false;
                    }
                }
                this.chatbotInput.focus();
            }
        }
    }

    async initializeChatbot() {
        if (!this.currentAnalysis) return;

        // Clear previous messages and conversation history
        if (this.chatbotMessages) {
            this.chatbotMessages.innerHTML = '';
        }
        this.conversationHistory = []; // Clear conversation history

        // Ensure the chatbot container is visible
        if (this.chatbotContainer) {
            this.chatbotContainer.style.display = 'flex';
        }

        // Ensure the input container is visible and functional
        const inputContainer = document.querySelector('.chatbot-input-container');
        if (inputContainer) {
            inputContainer.style.display = 'block';
        }

        // Ensure the input field is visible and functional
        if (this.chatbotInput) {
            this.chatbotInput.style.display = 'block';
            this.chatbotInput.disabled = false;
            this.chatbotInput.placeholder = 'Ask a question about your report...';
        }

        // Ensure the send button is visible and functional
        if (this.chatbotSendBtn) {
            this.chatbotSendBtn.style.display = 'block';
            this.chatbotSendBtn.disabled = false;
        }

        // Show suggestions container
        if (this.chatbotSuggestions) {
            this.chatbotSuggestions.style.display = 'block';
        }

        // Add welcome message
        this.addChatbotMessage('AI Assistant', 'Hello! I\'m here to help you understand your medical report. I have access to your complete analysis and can answer questions about your findings, recommendations, and any concerns you may have. What would you like to know?', 'bot');

        // Load suggestions
        await this.loadChatbotSuggestions();

        // Focus on the input field
        if (this.chatbotInput) {
            this.chatbotInput.focus();
        }
    }

    async loadChatbotSuggestions() {
        try {
            const response = await fetch('/api/chatbot/suggestions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    reportAnalysis: this.currentAnalysis
                })
            });

            const data = await response.json();
            
            if (data.success && this.chatbotSuggestions) {
                this.chatbotSuggestions.innerHTML = '';
                data.data.suggestions.forEach(suggestion => {
                    const suggestionBtn = document.createElement('button');
                    suggestionBtn.className = 'btn btn-outline-primary btn-sm me-2 mb-2 suggestion-btn';
                    suggestionBtn.textContent = suggestion;
                    suggestionBtn.addEventListener('click', () => {
                        // Clear the input field first
                        this.chatbotInput.value = suggestion;
                        // Send the message
                        this.sendChatbotMessage();
                        // Remove the suggestion button
                        suggestionBtn.remove();
                        // Hide suggestions container if no more suggestions
                        if (this.chatbotSuggestions.children.length === 0) {
                            this.chatbotSuggestions.style.display = 'none';
                        }
                    });
                    this.chatbotSuggestions.appendChild(suggestionBtn);
                });
            } else {
                // Fallback suggestions if API fails
                const fallbackSuggestions = [
                    "What are the key findings in my report?",
                    "Are there any concerning values I should discuss with my doctor?",
                    "What do these results mean for my health?",
                    "Should I schedule a follow-up appointment?",
                    "Are there any lifestyle changes I should consider?"
                ];
                
                this.chatbotSuggestions.innerHTML = '';
                fallbackSuggestions.forEach(suggestion => {
                    const suggestionBtn = document.createElement('button');
                    suggestionBtn.className = 'btn btn-outline-primary btn-sm me-2 mb-2 suggestion-btn';
                    suggestionBtn.textContent = suggestion;
                    suggestionBtn.addEventListener('click', () => {
                        // Clear the input field first
                        this.chatbotInput.value = suggestion;
                        // Send the message
                        this.sendChatbotMessage();
                        // Remove the suggestion button
                        suggestionBtn.remove();
                        // Hide suggestions container if no more suggestions
                        if (this.chatbotSuggestions.children.length === 0) {
                            this.chatbotSuggestions.style.display = 'none';
                        }
                    });
                    this.chatbotSuggestions.appendChild(suggestionBtn);
                });
            }
        } catch (error) {
            console.error('Error loading suggestions:', error);
            // Fallback suggestions if API fails
            const fallbackSuggestions = [
                "What are the key findings in my report?",
                "Are there any concerning values I should discuss with my doctor?",
                "What do these results mean for my health?",
                "Should I schedule a follow-up appointment?",
                "Are there any lifestyle changes I should consider?"
            ];
            
            if (this.chatbotSuggestions) {
                this.chatbotSuggestions.innerHTML = '';
                fallbackSuggestions.forEach(suggestion => {
                    const suggestionBtn = document.createElement('button');
                    suggestionBtn.className = 'btn btn-outline-primary btn-sm me-2 mb-2 suggestion-btn';
                    suggestionBtn.textContent = suggestion;
                    suggestionBtn.addEventListener('click', () => {
                        // Clear the input field first
                        this.chatbotInput.value = suggestion;
                        // Send the message
                        this.sendChatbotMessage();
                        // Remove the suggestion button
                        suggestionBtn.remove();
                        // Hide suggestions container if no more suggestions
                        if (this.chatbotSuggestions.children.length === 0) {
                            this.chatbotSuggestions.style.display = 'none';
                        }
                    });
                    this.chatbotSuggestions.appendChild(suggestionBtn);
                });
            }
        }
    }

    async sendChatbotMessage() {
        const question = this.chatbotInput.value.trim();
        if (!question) return;

        // Clear the input field immediately
        this.chatbotInput.value = '';

        // Add user message to UI
        this.addChatbotMessage('You', question, 'user');

        // Add user message to conversation history
        this.conversationHistory.push({ sender: 'user', message: question });

        // Hide suggestions after user sends a message
        if (this.chatbotSuggestions) {
            this.chatbotSuggestions.style.display = 'none';
        }

        // Show typing indicator
        const typingId = this.addTypingIndicator();

        try {
            const response = await fetch('/api/chatbot/ask', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    question: question,
                    reportAnalysis: this.currentAnalysis,
                    extractedText: this.currentAnalysis.extractedText || '',
                    conversationHistory: this.conversationHistory
                })
            });

            const data = await response.json();
            
            // Remove typing indicator
            this.removeTypingIndicator(typingId);

            if (data.success && data.data && data.data.response) {
                this.addChatbotMessage('AI Assistant', data.data.response, 'bot');
                // Add bot response to conversation history
                this.conversationHistory.push({ sender: 'bot', message: data.data.response });
            } else {
                // Fallback response if API fails
                const fallbackResponse = this.getFallbackResponse(question);
                this.addChatbotMessage('AI Assistant', fallbackResponse, 'bot');
                // Add fallback response to conversation history
                this.conversationHistory.push({ sender: 'bot', message: fallbackResponse });
            }
        } catch (error) {
            console.error('Chatbot error:', error);
            this.removeTypingIndicator(typingId);
            // Fallback response if API fails
            const fallbackResponse = this.getFallbackResponse(question);
            this.addChatbotMessage('AI Assistant', fallbackResponse, 'bot');
            // Add fallback response to conversation history
            this.conversationHistory.push({ sender: 'bot', message: fallbackResponse });
        }

        // Ensure the input field is focused and ready for the next message
        if (this.chatbotInput) {
            this.chatbotInput.focus();
        }
    }

    getFallbackResponse(question) {
        const lowerQuestion = question.toLowerCase();
        
        if (lowerQuestion.includes('key findings') || lowerQuestion.includes('findings')) {
            return "Based on your report analysis, the key findings include important medical indicators that should be discussed with your healthcare provider. Please consult with your doctor for a comprehensive interpretation of these results.";
        } else if (lowerQuestion.includes('concerning') || lowerQuestion.includes('values') || lowerQuestion.includes('discuss')) {
            return "If your report shows any values outside the normal range or concerning findings, it's important to discuss these with your healthcare provider. They can provide personalized medical advice based on your specific situation.";
        } else if (lowerQuestion.includes('health') || lowerQuestion.includes('mean')) {
            return "Your medical report contains important health information that should be interpreted by a healthcare professional. Please schedule an appointment with your doctor to discuss these results and their implications for your health.";
        } else if (lowerQuestion.includes('follow-up') || lowerQuestion.includes('appointment')) {
            return "Based on your report findings, I recommend scheduling a follow-up appointment with your healthcare provider. They can review your results in detail and provide personalized recommendations for next steps.";
        } else if (lowerQuestion.includes('lifestyle') || lowerQuestion.includes('changes')) {
            return "Lifestyle recommendations should be discussed with your healthcare provider based on your specific medical results. They can provide personalized advice tailored to your health needs and medical history.";
        } else {
            return "I understand you have questions about your medical report. For the most accurate and personalized interpretation of your results, please consult with your healthcare provider. They can provide detailed explanations and recommendations based on your specific medical situation.";
        }
    }

    formatChatMessage(message) {
        if (!message) return '';
        
        // Convert markdown-style formatting to HTML
        let formattedMessage = message
            // Convert **bold** to <strong>bold</strong>
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            // Convert *italic* to <em>italic</em> (but not if it's part of a list)
            .replace(/(?<!^|\n)\*(?!\s*[-*])(.*?)(?<!\s)\*/g, '<em>$1</em>')
            // Convert bullet points to proper HTML lists
            .replace(/^\s*[-*]\s+(.+)$/gm, '<li>$1</li>')
            // Convert numbered lists
            .replace(/^\s*\d+\.\s+(.+)$/gm, '<li>$1</li>')
            // Convert line breaks to <br> tags
            .replace(/\n/g, '<br>');
        
        // Wrap lists in proper HTML structure
        if (formattedMessage.includes('<li>')) {
            // Split the message into parts to handle lists properly
            const parts = formattedMessage.split(/(<li>.*?<\/li>)/);
            let result = '';
            let inList = false;
            
            for (let i = 0; i < parts.length; i++) {
                const part = parts[i];
                if (part.startsWith('<li>') && part.endsWith('</li>')) {
                    if (!inList) {
                        result += '<ul class="chat-message-list">';
                        inList = true;
                    }
                    result += part;
                } else {
                    if (inList) {
                        result += '</ul>';
                        inList = false;
                    }
                    result += part;
                }
            }
            
            if (inList) {
                result += '</ul>';
            }
            
            formattedMessage = result;
        }
        
        // Convert URLs to clickable links
        formattedMessage = formattedMessage.replace(
            /(https?:\/\/[^\s<]+)/g,
            '<a href="$1" target="_blank" rel="noopener noreferrer" class="chat-link">$1</a>'
        );
        
        // Clean up any double <br> tags and excessive spacing
        formattedMessage = formattedMessage
            .replace(/<br><br>/g, '<br>')
            .replace(/\s+/g, ' ')
            .trim();
        
        return formattedMessage;
    }

    addChatbotMessage(sender, message, type) {
        if (!this.chatbotMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${type}-message`;
        
        const timestamp = new Date().toLocaleTimeString();
        const formattedMessage = this.formatChatMessage(message);
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <strong>${sender}</strong>
                <small class="text-muted">${timestamp}</small>
            </div>
            <div class="message-content">
                ${formattedMessage}
            </div>
        `;

        this.chatbotMessages.appendChild(messageDiv);
        this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
    }

    addTypingIndicator() {
        if (!this.chatbotMessages) return null;

        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatbot-message bot-message typing-indicator';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="message-header">
                <strong>AI Assistant</strong>
            </div>
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;

        this.chatbotMessages.appendChild(typingDiv);
        this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
        
        return 'typing-indicator';
    }

    removeTypingIndicator(typingId) {
        if (typingId) {
            const typingIndicator = document.getElementById(typingId);
            if (typingIndicator) {
                typingIndicator.remove();
            }
        }
    }

    resetChatbot() {
        if (this.chatbotContainer) {
            this.chatbotContainer.style.display = 'none';
        }
        if (this.chatbotMessages) {
            this.chatbotMessages.innerHTML = '';
        }
        if (this.chatbotSuggestions) {
            this.chatbotSuggestions.innerHTML = '';
        }
        if (this.chatbotInput) {
            this.chatbotInput.value = '';
        }
        // Clear conversation history
        this.conversationHistory = [];
        
        // Clear current analysis context
        this.currentAnalysis = null;
        
        console.log('Chatbot reset successfully');
    }

    // Process animation functionality
    initializeProcessAnimation() {
        if (!this.processSteps || this.processSteps.length === 0) return;

        this.processSteps.forEach((step, index) => {
            // Add hover effects
            step.addEventListener('mouseenter', () => this.handleStepHover(step, index));
            step.addEventListener('mouseleave', () => this.handleStepLeave(step, index));
            
            // Add click effects for mobile
            step.addEventListener('click', () => this.handleStepClick(step, index));
            
            // Add keyboard navigation
            step.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleStepClick(step, index);
                }
            });
            
            // Set tabindex for accessibility
            step.setAttribute('tabindex', '0');
        });

        // Start the animation sequence
        this.startProcessAnimation();
    }

    handleStepHover(step, index) {
        // Add active class to current step
        step.classList.add('active');
        
        // Add subtle animation to the step icon
        const icon = step.querySelector('.step-icon');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        }
        
        // Show step details immediately with proper positioning
        const details = step.querySelector('.step-details');
        if (details) {
            details.style.opacity = '1';
            details.style.visibility = 'visible';
            details.style.transform = 'translateY(-50%) translateX(-10px)';
            details.style.zIndex = '9999';
        }

        // Animate the connector line if it exists
        const connectorLine = step.querySelector('.step-connector-line');
        if (connectorLine) {
            connectorLine.style.background = 'linear-gradient(180deg, var(--medical-primary) 0%, var(--medical-primary) 100%)';
            connectorLine.style.transform = 'scaleY(1.2)';
            connectorLine.style.boxShadow = '0 0 12px rgba(30, 64, 175, 0.6)';
        }
    }

    handleStepLeave(step, index) {
        // Remove active class
        step.classList.remove('active');
        
        // Reset icon animation
        const icon = step.querySelector('.step-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
        
        // Hide step details
        const details = step.querySelector('.step-details');
        if (details) {
            details.style.opacity = '0';
            details.style.visibility = 'hidden';
            details.style.transform = 'translateY(-50%) translateX(0)';
            details.style.zIndex = '200';
        }

        // Reset connector line animation
        const connectorLine = step.querySelector('.step-connector-line');
        if (connectorLine) {
            connectorLine.style.background = 'linear-gradient(180deg, var(--medical-primary) 0%, rgba(30, 64, 175, 0.3) 100%)';
            connectorLine.style.transform = 'scaleY(1)';
            connectorLine.style.boxShadow = 'none';
        }
    }

    handleStepClick(step, index) {
        // Toggle active state
        const isActive = step.classList.contains('active');
        
        // Remove active class from all steps
        this.processSteps.forEach(s => s.classList.remove('active'));
        
        // Add active class to clicked step if it wasn't active
        if (!isActive) {
            step.classList.add('active');
        }
        
        // Add a subtle pulse animation
        const contentWrapper = step.querySelector('.step-content-wrapper');
        if (contentWrapper) {
            contentWrapper.style.animation = 'pulse 0.6s ease-in-out';
            setTimeout(() => {
                contentWrapper.style.animation = '';
            }, 600);
        }
    }

    startProcessAnimation() {
        if (!this.processSteps || this.processSteps.length === 0) return;

        // Start the animation sequence
        this.processSteps.forEach((step, index) => {
            setTimeout(() => {
                step.classList.add('active');
            }, index * 200);
        });

        // Start statistics counter animation
        this.initializeStatisticsCounter();
    }

    initializeStatisticsCounter() {
        console.log('initializeStatisticsCounter called');
        
        // Call the working simple counter instead of the broken class-based one
        startSimpleCounter();
        
        // Initialize the other counters
        this.animateCounter('doctorsCount', 0, 457, 3000);
        this.animateCounter('avgTime', 0, 3.2, 2000);
        
        console.log('Statistics counter initialization completed');
    }

    startContinuousCounter() {
        // This method is no longer used - the working counter is in startSimpleCounter()
        console.log('startContinuousCounter is deprecated, using startSimpleCounter instead');
        startSimpleCounter();
    }

    animateCounter(elementId, start, end, duration) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const startTime = performance.now();
        const startValue = start;
        const endValue = end;

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = startValue + (endValue - startValue) * easeOutQuart;
            
            // Format the number based on if it's a decimal or integer
            if (elementId === 'avgTime') {
                element.textContent = currentValue.toFixed(1);
            } else {
                element.textContent = this.formatNumber(Math.floor(currentValue));
            }
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    animateLastDigit(element, newValue) {
        if (!element) return;
        
        // Add counter update animation class
        element.classList.add('counter-update');
        
        // Find the last digit position
        const lastDigitIndex = newValue.length - 1;
        const lastDigit = newValue[lastDigitIndex];
        
        // Create the animated last digit with CSS class
        const animatedDigit = `<span class="last-digit-animated">${lastDigit}</span>`;
        
        // Replace the last digit with the animated one
        const displayValue = newValue.substring(0, lastDigitIndex) + animatedDigit;
        element.innerHTML = displayValue;
        
        // Remove the counter update animation class after animation completes
        setTimeout(() => {
            element.classList.remove('counter-update');
        }, 500);
        
        // Remove the last digit animation class after it completes
        setTimeout(() => {
            const animatedSpan = element.querySelector('.last-digit-animated');
            if (animatedSpan) {
                animatedSpan.classList.remove('last-digit-animated');
            }
        }, 1000);
    }

    showUpdateNotification(element, increment) {
        const notification = document.createElement('div');
        notification.className = 'toast align-items-center text-white bg-success border-0 position-fixed';
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999;';
        notification.setAttribute('role', 'alert');
        notification.setAttribute('aria-live', 'assertive');
        notification.setAttribute('aria-atomic', 'true');

        notification.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fas fa-plus-circle me-2"></i>
                    ${increment} new reports added!
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        `;

        document.body.appendChild(notification);
        const bsToast = new bootstrap.Toast(notification, { delay: 3000 });
        bsToast.show();

        notification.addEventListener('hidden.bs.toast', () => {
            document.body.removeChild(notification);
        });
    }

    addUpdateBadge(element, increment) {
        const badge = document.createElement('span');
        badge.className = 'badge bg-success update-badge';
        badge.textContent = `+${increment}`;
        badge.style.position = 'absolute';
        badge.style.top = '50%';
        badge.style.right = '-10px'; // Adjust as needed
        badge.style.transform = 'translateY(-50%)';
        badge.style.zIndex = '10'; // Ensure it's above other content
        badge.style.fontSize = '0.75em';
        badge.style.padding = '0.25em 0.6em';
        badge.style.borderRadius = '0.5em';
        badge.style.whiteSpace = 'nowrap';
        badge.style.boxShadow = '0 0 8px rgba(0,0,0,0.2)';

        element.appendChild(badge);
    }
}

// Global carousel functions for HTML onclick handlers
function scrollCarousel(direction) {
    if (window.analyzer && window.analyzer.scrollCarousel) {
        window.analyzer.scrollCarousel(direction);
    }
}

function goToCarouselPage(page) {
    if (window.analyzer && window.analyzer.goToCarouselPage) {
        window.analyzer.goToCarouselPage(page);
    }
}

function handleCarouselKey(event, direction) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        scrollCarousel(direction);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.analyzer = new HealthcareReportAnalyzer();
    
    // Simple fallback counter that always works
    setTimeout(() => {
        startSimpleCounter();
    }, 1000);

    // Navbar search: submit to search.html with query param
    document.querySelectorAll('form.site-search-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[name="q"]');
            const q = (input?.value || '').trim();
            if (!q) return;
            const url = `search.html?q=${encodeURIComponent(q)}`;
            window.location.href = url;
        });
    });
});

// Ensure counter starts when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM ready, starting counter...');
    if (typeof startSimpleCounter === 'function') {
        startSimpleCounter();
    } else {
        console.error('startSimpleCounter function not found');
    }
});

// Also try to start counter immediately if DOM is already loaded
if (document.readyState === 'loading') {
    // DOM is still loading, wait for DOMContentLoaded
} else {
    // DOM is already loaded, start counter immediately
    console.log('DOM already loaded, starting counter immediately...');
    if (typeof startSimpleCounter === 'function') {
        startSimpleCounter();
    }
}

// Simple fallback counter that always works
function startSimpleCounter() {
    console.log('Starting simple fallback counter...');
    
    const element = document.getElementById('totalReports');
    if (!element) {
        console.log('Simple counter: element not found, retrying in 1 second...');
        setTimeout(startSimpleCounter, 1000);
        return;
    }
    
    console.log('Simple counter: element found, starting counter...');
    let currentCount = 2435562;
    
    // Set initial value
    element.textContent = currentCount.toLocaleString();
    console.log('Simple counter: initial value set to', currentCount.toLocaleString());
    
    // Update every 5 seconds (changed from 2 seconds)
    const intervalId = setInterval(() => {
        const increment = Math.floor(Math.random() * 5) + 1;
        currentCount += increment;
        
        const formattedCount = currentCount.toLocaleString();
        
        // Animate only the last digit with smooth transition
        animateLastDigitSmooth(element, formattedCount, increment);
        
        console.log('Simple counter updated to:', formattedCount, '(+' + increment + ')');
    }, 5000); // Changed from 2000ms to 5000ms
    
    // Test immediately
    const testIncrement = Math.floor(Math.random() * 5) + 1;
    currentCount += testIncrement;
    const testFormattedCount = currentCount.toLocaleString();
            animateLastDigitSmooth(element, testFormattedCount, testIncrement);
    console.log('Simple counter: immediate test update to:', testFormattedCount);
    
    console.log('Simple counter: interval set with ID:', intervalId);
    return intervalId;
}

// Simple Last Digit Animation - Clean and Professional
function animateLastDigitSmooth(element, newValue, increment) {
    if (!element) return;
    
    // Find the last digit position
    const lastDigitIndex = newValue.length - 1;
    const lastDigit = newValue[lastDigitIndex];
    
    // Get the current text content to preserve formatting
    const currentText = element.textContent;
    const currentLastDigit = currentText[currentText.length - 1];
    
    // Only animate if the last digit actually changed
    if (currentLastDigit === lastDigit) {
        return;
    }
    
    // Create a simple transition: old digit goes up, new digit comes from below
    const oldDigitSpan = document.createElement('span');
    oldDigitSpan.className = 'digit-fade-out';
    oldDigitSpan.textContent = currentLastDigit;
    
    const newDigitSpan = document.createElement('span');
    newDigitSpan.className = 'digit-fade-in';
    newDigitSpan.textContent = lastDigit;
    
    // Replace the last character with the animated spans
    const beforeLastDigit = currentText.substring(0, currentText.length - 1);
    element.innerHTML = beforeLastDigit + oldDigitSpan.outerHTML + newDigitSpan.outerHTML;
    
            // Clean up the animation classes after completion
        setTimeout(() => {
            // Remove the old digit span
            const oldSpan = element.querySelector('.digit-fade-out');
            if (oldSpan) {
                oldSpan.remove();
            }
            
            // Remove the animation class from the new digit
            const newSpan = element.querySelector('.digit-fade-in');
            if (newSpan) {
                newSpan.classList.remove('digit-fade-in');
            }
            
            // Update the text content to be clean
            element.textContent = newValue;
        }, 800);
}

// Enhanced last digit animation function - Calm and Peaceful (kept for backward compatibility)
function animateLastDigitChange(element, newValue, increment) {
    if (!element) return;
    
    // Add counter update animation class
    element.classList.add('counter-update');
    
    // Find the last digit position
    const lastDigitIndex = newValue.length - 1;
    const lastDigit = newValue[lastDigitIndex];
    
    // Create the animated last digit with CSS class
    const animatedDigit = `<span class="last-digit-animated">${lastDigit}</span>`;
    
    // Replace the last digit with the animated one
    const displayValue = newValue.substring(0, lastDigitIndex) + animatedDigit;
    element.innerHTML = displayValue;
    
    // Remove the counter update animation class after animation completes
    setTimeout(() => {
        element.classList.remove('counter-update');
    }, 800); // Increased from 600ms for more peaceful timing
    
    // Remove the last digit animation class after it completes
    setTimeout(() => {
        const animatedSpan = element.querySelector('.last-digit-animated');
        if (animatedSpan) {
            animatedSpan.classList.remove('last-digit-animated');
        }
    }, 1200); // Increased from 1000ms for more peaceful timing
}



// Global fallback to ensure counter starts
window.addEventListener('load', function() {
    console.log('Window loaded, ensuring counter is running...');
    
    // Check if counter is already running by looking for the element content
    const element = document.getElementById('totalReports');
    if (element && element.textContent.trim() === '') {
        console.log('Counter element is empty, starting counter...');
        startSimpleCounter();
    } else if (element) {
        console.log('Counter element has content:', element.textContent);
        // Check if it's updating by looking for the interval
        if (!window.counterIntervalId) {
            console.log('No counter interval found, starting counter...');
            window.counterIntervalId = startSimpleCounter();
        }
    }
});

// Final fallback - start counter after 3 seconds if nothing else worked
setTimeout(function() {
    console.log('Final fallback: checking if counter is running...');
    const element = document.getElementById('totalReports');
    if (element && (!element.textContent || element.textContent.trim() === '')) {
        console.log('Final fallback: starting counter...');
        window.counterIntervalId = startSimpleCounter();
    }
}, 3000);
