// Custom Alert Utility Functions

// Show custom alert dialog
export const showAlert = (message, type = 'info', title = '') => {
  return new Promise((resolve) => {
    // Remove existing alerts
    const existingAlert = document.querySelector('.custom-alert-overlay');
    if (existingAlert) {
      existingAlert.remove();
    }

    // Set title based on type if not provided
    if (!title) {
      switch(type) {
        case 'success':
          title = 'Success!';
          break;
        case 'error':
          title = 'Error!';
          break;
        case 'warning':
          title = 'Warning!';
          break;
        default:
          title = 'Information';
      }
    }

    // Icon emojis for different types
    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'custom-alert-overlay';
    
    // Create alert box
    const alertBox = document.createElement('div');
    alertBox.className = 'custom-alert-box';
    alertBox.innerHTML = `
      <div class="custom-alert-icon ${type}">
        ${icons[type] || icons.info}
      </div>
      <h3 class="custom-alert-title">${title}</h3>
      <p class="custom-alert-message">${message}</p>
      <button class="custom-alert-button">OK</button>
    `;

    overlay.appendChild(alertBox);
    document.body.appendChild(overlay);

    // Add click handlers
    const button = alertBox.querySelector('.custom-alert-button');
    const closeAlert = () => {
      overlay.style.animation = 'fadeOut 0.3s ease';
      setTimeout(() => {
        overlay.remove();
        resolve();
      }, 300);
    };

    button.addEventListener('click', closeAlert);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeAlert();
    });
  });
};

// Show toast notification
export const showToast = (message, type = 'info', duration = 3000) => {
  // Remove existing toasts
  const existingToast = document.querySelector('.toast-notification');
  if (existingToast) {
    existingToast.remove();
  }

  // Icon emojis for different types
  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  };

  // Create toast
  const toast = document.createElement('div');
  toast.className = `toast-notification ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close">×</button>
  `;

  document.body.appendChild(toast);

  // Close button handler
  const closeButton = toast.querySelector('.toast-close');
  const closeToast = () => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 500);
  };

  closeButton.addEventListener('click', closeToast);

  // Auto close after duration
  if (duration > 0) {
    setTimeout(closeToast, duration);
  }
};

// Wrapper function to replace native alert
export const customAlert = (message) => {
  // Determine type based on message content
  let type = 'info';
  let title = '';
  
  if (message.toLowerCase().includes('success') || message.toLowerCase().includes('registered')) {
    type = 'success';
  } else if (message.toLowerCase().includes('error') || message.toLowerCase().includes('failed') || message.toLowerCase().includes('invalid')) {
    type = 'error';
  } else if (message.toLowerCase().includes('please') || message.toLowerCase().includes('fill')) {
    type = 'warning';
  }
  
  return showAlert(message, type, title);
};

// Quick access functions
export const alertSuccess = (message, title = 'Success!') => showAlert(message, 'success', title);
export const alertError = (message, title = 'Error!') => showAlert(message, 'error', title);
export const alertWarning = (message, title = 'Warning!') => showAlert(message, 'warning', title);
export const alertInfo = (message, title = 'Information') => showAlert(message, 'info', title);

export const toastSuccess = (message) => showToast(message, 'success');
export const toastError = (message) => showToast(message, 'error');
export const toastWarning = (message) => showToast(message, 'warning');
export const toastInfo = (message) => showToast(message, 'info');
