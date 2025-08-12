const userData = {
    uploadedResources: [
      { title: 'Mathematics Notes', date: '2023-10-01' },
      { title: 'Physics PPT', date: '2023-10-05' }
    ],
    downloadedResources: [
      { title: 'Chemistry Notes', date: '2023-10-03' }
    ]
  };
  
  const uploadedResourcesList = document.querySelector('.uploaded-resources .resource-list');
  const downloadedResourcesList = document.querySelector('.downloaded-resources .resource-list');
  
  userData.uploadedResources.forEach(resource => {
    uploadedResourcesList.innerHTML += `
      <div class="resource-item">
        <h4>${resource.title}</h4>
        <p>Uploaded on ${resource.date}</p>
      </div>
    `;
  });
  
  userData.downloadedResources.forEach(resource => {
    downloadedResourcesList.innerHTML += `
      <div class="resource-item">
        <h4>${resource.title}</h4>
        <p>Downloaded on ${resource.date}</p>
      </div>
    `;
  });