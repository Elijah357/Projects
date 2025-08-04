document.addEventListener('DOMContentLoaded', function() {
    // ========== LOGIN PAGE FUNCTIONALITY ==========
    const loginForm = document.querySelector('form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Basic validation
            if (!email || !password) {
                alert('Please fill in all fields!');
                return;
            }
            
            console.log('Login Attempt:', { email, password });
            window.location.href = "upload.html"; // Redirect to upload page
        });
    }

    // ========== IMAGE UPLOAD FUNCTIONALITY (for upload.html) ==========
  const fileInput = document.getElementById('fileInput');
  const submitBtn = document.getElementById('submitBtn');
  const previewContainer = document.getElementById('imagePreview');

  if (fileInput && submitBtn && previewContainer) {
    // Show preview when file is selected
    fileInput.addEventListener('change', function() {
      const file = this.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          previewContainer.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
          previewContainer.style.display = 'block';
        };
        reader.readAsDataURL(file);
      }
    });

    
// ===== IMAGE UPLOAD WITH COMPRESSION =====
submitBtn.addEventListener('click', async function() {
  if (!fileInput.files[0]) {
    alert('Please select an image first!');
    return;
  }

  const file = fileInput.files[0];
  
  // Show uploading status
  const statusElement = document.getElementById('uploadStatus');
  statusElement.textContent = "Compressing image...";
  
  try {
    // Compress image first
    const compressedFile = await compressImage(file);
    
    // Convert to Base64
    const reader = new FileReader();
    reader.onload = function(e) {
      // Save only the first 3MB (safe limit)
      const base64Data = e.target.result.slice(0, 3000000); 
      localStorage.setItem('uploadedImage', base64Data);
      
      statusElement.textContent = "Upload successful! Redirecting...";
      setTimeout(() => {
        window.location.href = "fileupload.html";
      }, 1000);
    };
    reader.readAsDataURL(compressedFile);
  } catch (error) {
    statusElement.textContent = "Error: " + error.message;
    console.error(error);
  }
});

// Image compression function
async function compressImage(file, maxWidth = 800, quality = 0.7) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = function(event) {
      const img = new Image();
      img.src = event.target.result;
      
      img.onload = function() {
        const canvas = document.createElement('canvas');
        const scale = Math.min(maxWidth / img.width, 1);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        canvas.toBlob((blob) => {
          resolve(new File([blob], file.name, {
            type: 'image/jpeg',
            lastModified: Date.now()
          }));
        }, 'image/jpeg', quality);
      };
    };
    reader.readAsDataURL(file);
  });
}
  }

  // ===== DISPLAY UPLOADED IMAGE =====
  const dynamicImage = document.getElementById('dynamicImage');
  if (dynamicImage && localStorage.getItem('uploadedImage')) {
    dynamicImage.src = localStorage.getItem('uploadedImage');
    const textElement = document.getElementById('text');
    if (textElement) textElement.style.display = 'none';
  }
});