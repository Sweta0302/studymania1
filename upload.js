document.getElementById('upload-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const category = document.getElementById('category').value;
    const file = document.getElementById('file').files[0];
  
    if (!file) {
      alert('Please select a file to upload.');
      return;
    }
  
    alert('Resource uploaded successfully!');
    window.location.href = 'dashboard.html'; 
  });