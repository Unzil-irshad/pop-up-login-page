import React from 'react';

const ThemePanel = () => {
  const colors = [
    { name: 'green', hex: '#5ac24e' },
    { name: 'blue', hex: '#65b4f3' },
    { name: 'orange', hex: '#f5a640' },
    { name: 'pink', hex: '#ee6192' },
    { name: 'purple', hex: '#bb68c8' },
    { name: 'red', hex: '#ee534f' }
  ];

  const handleColorChange = (color) => {
    document.documentElement.setAttribute('data-theme', color);
  };

  return (
    <div className="theme_panel">
      <div className="toggle_bts">
        <a className="toggle-theme-panel" href="#">
          <i className="icon la la-gear"></i>
        </a>
      </div>
      <div className="theme_menu">
        <h4>Need Wordpress Version?</h4>
        <a href="https://themeforest.net/collections/8230379" target="_blank" className="buy-btn wp_btn" style={{marginTop: '0', background: '#248fef'}}>
          <i className="ion ion-social-wordpress"></i>Click Here
        </a>
        <h4>Color Switcher</h4>
        <div className="segment">
          <ul className="theme layout_style">
            {colors.map((color) => (
              <li key={color.name}>
                <a
                  title={`theme-${color.name}`}
                  href="#"
                  data-color={color.name}
                  style={{backgroundColor: color.hex}}
                  onClick={() => handleColorChange(color.name)}
                ></a>
              </li>
            ))}
          </ul>
        </div>
        <div className="clear"></div>
        <h4>RTL/LTR Version</h4>
        <ul className="theme demo_list">
          <li style={{width: '50%'}}><a href="index-rtl.html"><strong>RTL</strong></a></li>
          <li style={{width: '50%'}}><a href="index.html"><strong>LTL</strong></a></li>
        </ul>
        <div className="clear"></div>
        <h4>Background Demos</h4>
        <ul className="theme demo_list">
          <li style={{width: '50%'}}><a href="index.html"><strong>BG Image</strong></a></li>
          <li style={{width: '50%'}}><a href="index-video.html"><strong>BG Video</strong></a></li>
          <li style={{width: '50%'}}><a href="index-particles.html"><strong>BG Particles</strong></a></li>
          <li style={{width: '50%'}}><a href="index-bgcolor.html"><strong>BG Color</strong></a></li>
        </ul>
        <div className="clear"></div>
        <a href="https://themeforest.net/item/patrick-personal-vcard-resume-cv-template/22390204" className="buy-btn">
          <i className="ion ion-android-cart"></i>Buy Template
        </a>
      </div>
    </div>
  );
};

export default ThemePanel;
