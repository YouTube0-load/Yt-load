function downloadVideo(){

  const url =
  document.getElementById('videoURL').value;

  const quality =
  document.getElementById('quality').value;

  if(!url){

    alert('Paste YouTube URL');

    return;
  }

  window.location.href =
  `/download?url=${encodeURIComponent(url)}&quality=${quality}`;
}