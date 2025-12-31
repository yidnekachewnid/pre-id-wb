// src/imageLoader.js
function importAll(r) {
    let images = {};
    r.keys().map((item, index) => { images[item.replace('./', '')] = r(item); });
    return images;
  }
  
  const images = importAll(require.context('./help', false, /\.(jpg|jpeg|png)$/));
  
  export default images;
  