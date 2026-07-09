function PreviewButtons({ setView }) {

  const changeView = (screen) => {
    console.log(screen);
    setView(screen);
  };

  return (
    <div className="preview-buttons">

      <button 
        onClick={() => changeView("desktop")}
        title="Desktop"
      >
        🖥️
      </button>

      <button 
        onClick={() => changeView("laptop")}
        title="Laptop"
      >
        💻
      </button>

      <button 
        onClick={() => changeView("tablet")}
        title="Tablet"
      >
        📱
      </button>

      <button 
        onClick={() => changeView("mobileL")}
        title="Mobile Large"
      >
        📲
      </button>

      <button 
        onClick={() => changeView("mobileS")}
        title="Mobile Small"
      >
        📞
      </button>

    </div>
  );
}

export default PreviewButtons;