// Global State
const state = {
    isRunning: false,
    isPaused: false,
    tasks: [],
    currentTaskIndex: 0,
    startTime: null,
    totalTasks: 0,
    completedTasks: 0,
    logs: []
};

// DOM Elements
const elements = {
    goalInput: document.getElementById('goalInput'),
    startBtn: document.getElementById('startBtn'),
    pauseBtn: document.getElementById('pauseBtn'),
    resetBtn: document.getElementById('resetBtn'),
    controlBtns: document.getElementById('controlBtns'),
    progressCard: document.getElementById('progressCard'),
    progressBar: document.getElementById('progressBar'),
    progressPercent: document.getElementById('progressPercent'),
    currentTask: document.getElementById('currentTask'),
    tasksCard: document.getElementById('tasksCard'),
    tasksList: document.getElementById('tasksList'),
    logsContainer: document.getElementById('logsContainer'),
    pauseText: document.getElementById('pauseText'),
    clearLogs: document.getElementById('clearLogs'),
    downloadLogs: document.getElementById('downloadLogs'),
    totalTasks: document.getElementById('totalTasks'),
    completedTasks: document.getElementById('completedTasks'),
    activeTime: document.getElementById('activeTime'),
    efficiency: document.getElementById('efficiency'),
    feedbackBtn: document.getElementById('feedbackBtn'),
    feedbackModal: document.getElementById('feedbackModal'),
    closeModal: document.getElementById('closeModal'),
    feedbackForm: document.getElementById('feedbackForm'),
    successModal: document.getElementById('successModal'),
    closeSuccess: document.getElementById('closeSuccess')
};

// Timer Update Function
function updateTimer() {
    if (state.isRunning && !state.isPaused && state.startTime) {
        const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
        const seconds = (elapsed % 60).toString().padStart(2, '0');
        elements.activeTime.textContent = `${minutes}:${seconds}`;
        
        // Update efficiency
        if (state.totalTasks > 0) {
            const efficiency = Math.round((state.completedTasks / state.totalTasks) * 100);
            elements.efficiency.textContent = `${efficiency}%`;
        }
    }
}

// Start Timer
setInterval(updateTimer, 1000);

// Add Log Function
function addLog(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const colors = {
        error: 'text-red-400',
        success: 'text-green-400',
        thinking: 'text-purple-400',
        tool: 'text-yellow-400',
        system: 'text-blue-400',
        info: 'text-slate-300'
    };

    if (elements.logsContainer.querySelector('.text-center')) {
        elements.logsContainer.innerHTML = '';
    }

    const logDiv = document.createElement('div');
    logDiv.className = colors[type] || colors.info;
    logDiv.innerHTML = `<span class="text-slate-500">[${timestamp}]</span> ${message}`;
    elements.logsContainer.appendChild(logDiv);
    elements.logsContainer.scrollTop = elements.logsContainer.scrollHeight;
    
    // Store log
    state.logs.push({ timestamp, message, type });
    
    // Show download button if logs exist
    if (state.logs.length > 0) {
        elements.downloadLogs.classList.remove('hidden');
    }
}

// Create Task Element
function createTaskElement(task) {
    const statusColors = {
        completed: 'bg-green-900/30 border-green-500/50',
        running: 'bg-purple-900/30 border-purple-500/50 animate-pulse',
        pending: 'bg-slate-800/30 border-slate-600/30'
    };

    const statusBadges = {
        completed: 'bg-green-500/20 text-green-300',
        running: 'bg-purple-500/20 text-purple-300',
        pending: 'bg-slate-500/20 text-slate-300'
    };

    const icons = {
        completed: '<svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
        running: '<svg class="w-5 h-5 text-purple-400 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
        pending: '<div class="w-5 h-5 rounded-full border-2 border-slate-500"></div>'
    };

    return `
        <div class="rounded-lg p-4 border transition-all ${statusColors[task.status]}">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    ${icons[task.status]}
                    <div>
                        <div class="text-white font-medium">${task.name}</div>
                        <div class="text-purple-300 text-sm">Tool: ${task.tool}</div>
                    </div>
                </div>
                <span class="text-xs px-3 py-1 rounded-full ${statusBadges[task.status]}">
                    ${task.status}
                </span>
            </div>
        </div>
    `;
}

// Update Tasks UI
function updateTasksUI() {
    elements.tasksList.innerHTML = state.tasks.map(task => createTaskElement(task)).join('');
}

// Update Progress
function updateProgress(percent) {
    elements.progressBar.style.width = `${percent}%`;
    elements.progressPercent.textContent = `${Math.round(percent)}%`;
}

// Update Stats
function updateStats() {
    elements.totalTasks.textContent = state.totalTasks;
    elements.completedTasks.textContent = state.completedTasks;
}

// Sleep Function
async function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Break Down Goal
async function breakDownGoal(goal) {
    addLog(`🎯 Analyzing goal: "${goal}"`, 'thinking');
    await sleep(1000);
    addLog('🧠 Breaking down goal into sub-tasks...', 'thinking');

    state.tasks = [
        { id: 1, name: 'Research & Information Gathering', tool: 'Web Search', status: 'pending', duration: 3000 },
        { id: 2, name: 'Data Analysis & Pattern Recognition', tool: 'Data Analysis', status: 'pending', duration: 2500 },
        { id: 3, name: 'Strategy Planning', tool: 'Planning', status: 'pending', duration: 2000 },
        { id: 4, name: 'Solution Generation', tool: 'Code Generation', status: 'pending', duration: 3500 },
        { id: 5, name: 'Decision Making & Optimization', tool: 'Decision Making', status: 'pending', duration: 2000 }
    ];

    state.totalTasks = state.tasks.length;
    updateStats();

    await sleep(1000);
    elements.tasksCard.classList.remove('hidden');
    updateTasksUI();
    addLog(`✅ Created ${state.tasks.length} sub-tasks for execution`, 'success');
}

// Execute Task
async function executeTask(task, index) {
    task.status = 'running';
    updateTasksUI();
    elements.currentTask.textContent = `Currently: ${task.name}`;

    addLog(`🚀 Executing: ${task.name}`, 'info');
    addLog(`🔧 Using tool: ${task.tool}`, 'tool');

    await sleep(task.duration);

    task.status = 'completed';
    state.completedTasks++;
    updateTasksUI();
    updateStats();
    addLog(`✅ Completed: ${task.name}`, 'success');
    
    const progress = ((index + 1) / state.tasks.length) * 100;
    updateProgress(progress);
}

// Start Execution
async function startExecution() {
    const goal = elements.goalInput.value.trim();
    
    if (!goal) {
        addLog('⚠️ Please enter a goal first', 'error');
        return;
    }

    state.isRunning = true;
    state.isPaused = false;
    state.currentTaskIndex = 0;
    state.completedTasks = 0;
    state.startTime = Date.now();

    elements.startBtn.classList.add('hidden');
    elements.controlBtns.classList.remove('hidden');
    elements.progressCard.classList.remove('hidden');
    elements.goalInput.disabled = true;

    updateProgress(0);

    addLog('🤖 Agentic AI Agent initialized', 'system');
    await breakDownGoal(goal);
    await sleep(500);

    for (let i = 0; i < state.tasks.length; i++) {
        if (!state.isRunning) break;
        
        while (state.isPaused) {
            await sleep(100);
        }
        
        await executeTask(state.tasks[i], i);
    }

    if (state.isRunning) {
        addLog('🎉 Goal achieved successfully!', 'success');
        elements.currentTask.textContent = '';
    }
}

// Toggle Pause
function togglePause() {
    state.isPaused = !state.isPaused;
    elements.pauseText.textContent = state.isPaused ? 'Resume' : 'Pause';
    addLog(state.isPaused ? '⏸️ Execution paused' : '▶️ Resuming execution...', 'system');
}

// Reset
function reset() {
    state.isRunning = false;
    state.isPaused = false;
    state.tasks = [];
    state.currentTaskIndex = 0;
    state.completedTasks = 0;
    state.totalTasks = 0;
    state.startTime = null;

    elements.startBtn.classList.remove('hidden');
    elements.controlBtns.classList.add('hidden');
    elements.progressCard.classList.add('hidden');
    elements.tasksCard.classList.add('hidden');
    elements.goalInput.disabled = false;
    elements.goalInput.value = '';

    updateStats();
    elements.activeTime.textContent = '00:00';
    elements.efficiency.textContent = '0%';

    elements.logsContainer.innerHTML = '<div class="text-slate-400 text-center py-8">Waiting for agent to start...</div>';
    updateProgress(0);
    addLog('🔄 System reset', 'system');
}

// Clear Logs
function clearLogs() {
    state.logs = [];
    elements.logsContainer.innerHTML = '<div class="text-slate-400 text-center py-8">Logs cleared</div>';
    elements.downloadLogs.classList.add('hidden');
    addLog('🗑️ Logs cleared', 'system');
}

// Download Logs
function downloadLogs() {
    const logsText = state.logs.map(log => `[${log.timestamp}] ${log.message}`).join('\n');
    const blob = new Blob([logsText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agentic-ai-logs-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    addLog('📥 Logs downloaded successfully', 'success');
}

// Quick Suggestions
document.querySelectorAll('.suggestion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const suggestions = {
            'Marketing Plan': 'Create a comprehensive marketing strategy for a new product launch',
            'Data Analysis': 'Analyze customer behavior data and generate insights',
            'Code Review': 'Review and optimize existing codebase for performance improvements'
        };
        elements.goalInput.value = suggestions[btn.textContent] || btn.textContent;
    });
});

// Feedback Modal Functions
function openFeedbackModal() {
    elements.feedbackModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeFeedbackModal() {
    elements.feedbackModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    elements.feedbackForm.reset();
}

function openSuccessModal() {
    elements.successModal.style.display = 'block';
}

function closeSuccessModal() {
    elements.successModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Submit Feedback
async function submitFeedback(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        rating: formData.get('rating'),
        type: formData.get('type'),
        message: formData.get('message'),
        timestamp: new Date().toISOString()
    };

    // EmailJS Configuration (Replace with your EmailJS details)
    const serviceID = 'YOUR_SERVICE_ID'; // Replace with your EmailJS Service ID
    const templateID = 'YOUR_TEMPLATE_ID'; // Replace with your EmailJS Template ID
    const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with your EmailJS Public Key

    // Prepare email content
    const emailContent = `
        New Feedback Received!
        
        Name: ${data.name}
        Email: ${data.email}
        Rating: ${data.rating} ⭐
        Type: ${data.type}
        Message: ${data.message}
        Timestamp: ${data.timestamp}
    `;

    try {
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Send email using EmailJS
        // Uncomment below when you have EmailJS setup
        /*
        await emailjs.send(serviceID, templateID, {
            from_name: data.name,
            from_email: data.email,
            rating: data.rating,
            feedback_type: data.type,
            message: data.message,
            to_email: 'your-email@example.com' // Replace with your email
        }, publicKey);
        */

        // For demo purposes, we'll simulate success
        await sleep(1500);
        
        // Store feedback locally (you can also send to a backend)
        console.log('Feedback Data:', data);
        
        closeFeedbackModal();
        openSuccessModal();
        
        // Reset button state
        submitBtn.textContent = 'Send Feedback 🚀';
        submitBtn.disabled = false;
        
    } catch (error) {
        console.error('Error sending feedback:', error);
        alert('Error sending feedback. Please try again.');
        
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.textContent = 'Send Feedback 🚀';
        submitBtn.disabled = false;
    }
}

// Event Listeners
elements.startBtn.addEventListener('click', startExecution);
elements.pauseBtn.addEventListener('click', togglePause);
elements.resetBtn.addEventListener('click', reset);
elements.clearLogs.addEventListener('click', clearLogs);
elements.downloadLogs.addEventListener('click', downloadLogs);
elements.feedbackBtn.addEventListener('click', openFeedbackModal);
elements.closeModal.addEventListener('click', closeFeedbackModal);
elements.closeSuccess.addEventListener('click', closeSuccessModal);
elements.feedbackForm.addEventListener('submit', submitFeedback);

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === elements.feedbackModal) {
        closeFeedbackModal();
    }
    if (e.target === elements.successModal) {
        closeSuccessModal();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape key to close modals
    if (e.key === 'Escape') {
        if (elements.feedbackModal.style.display === 'block') {
            closeFeedbackModal();
        }
        if (elements.successModal.style.display === 'block') {
            closeSuccessModal();
        }
    }
    
    // Ctrl/Cmd + Enter to start agent
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !state.isRunning) {
        startExecution();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    addLog('💻 System ready. Enter your goal to begin.', 'system');
});
