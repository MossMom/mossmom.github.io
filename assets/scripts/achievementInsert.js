// Fetch external content
fetch('assets/html/achievements/stardew valley.html')
    .then(response => response.text())
    .then(data => {
        // Inject content into the placeholder
        document.getElementById('achievement1').innerHTML = data;
    })
    .catch(error => console.error('Error loading content:', error));

// Fetch external content
fetch('assets/html/achievements/outer wilds.html')
    .then(response => response.text())
    .then(data => {
        // Inject content into the placeholder
        document.getElementById('achievement2').innerHTML = data;
    })
    .catch(error => console.error('Error loading content:', error));

// Fetch external content
fetch('assets/html/achievements/hades.html')
    .then(response => response.text())
    .then(data => {
        // Inject content into the placeholder
        document.getElementById('achievement3').innerHTML = data;
    })
    .catch(error => console.error('Error loading content:', error));

// Fetch external content
fetch('assets/html/achievements/wip.html')
    .then(response => response.text())
    .then(data => {
        // Inject content into the placeholder
        document.getElementById('inProgress').innerHTML = data;
    })
    .catch(error => console.error('Error loading content:', error));