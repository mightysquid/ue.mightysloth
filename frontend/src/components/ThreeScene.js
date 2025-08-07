import React from 'react';

// Composant 3D de remplacement avec animations CSS pures
const ThreeScene = ({ showText = true, interactive = true, className = "" }) => {
  return (
    <div className={`three-scene-container ${className}`} style={{ minHeight: '400px' }}>
      <div 
        className="ue-3d-scene"
        style={{
          height: '400px',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #283593 100%)',
          borderRadius: '12px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Étoiles d'arrière-plan */}
        <div className="stars-bg">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                position: 'absolute',
                width: '2px',
                height: '2px',
                background: '#448aff',
                borderRadius: '50%',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `twinkle ${2 + Math.random() * 3}s infinite ${Math.random() * 2}s`,
                opacity: 0.7
              }}
            />
          ))}
        </div>

        {/* Cube central animé */}
        <div className="ue-logo-container">
          <div className="ue-central-cube">
            <div className="cube-face cube-front"></div>
            <div className="cube-face cube-back"></div>
            <div className="cube-face cube-right"></div>
            <div className="cube-face cube-left"></div>
            <div className="cube-face cube-top"></div>
            <div className="cube-face cube-bottom"></div>
          </div>
          
          {/* Cristaux orbitaux */}
          <div className="crystal crystal-1"></div>
          <div className="crystal crystal-2"></div>
          <div className="crystal crystal-3"></div>
          <div className="crystal crystal-4"></div>
          
          {/* Anneaux */}
          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>
        </div>

        {/* Texte 3D */}
        {showText && (
          <div className="scene-text">
            <div className="main-text">UE5 SHOWCASE</div>
            <div className="sub-text">MIGHTY SLOTH</div>
          </div>
        )}

        {/* Particules flottantes */}
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Styles CSS intégrés */}
      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        
        @keyframes rotate3d {
          from { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          to { transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
        }
        
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(60px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(60px) rotate(-360deg); }
        }
        
        @keyframes ring-spin {
          from { transform: rotateZ(0deg); }
          to { transform: rotateZ(360deg); }
        }
        
        @keyframes float-particle {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.8; }
        }
        
        .ue-logo-container {
          position: relative;
          width: 150px;
          height: 150px;
          animation: rotate3d 20s infinite linear;
        }
        
        .ue-central-cube {
          position: absolute;
          width: 60px;
          height: 60px;
          top: 50%;
          left: 50%;
          margin: -30px 0 0 -30px;
          transform-style: preserve-3d;
        }
        
        .cube-face {
          position: absolute;
          width: 60px;
          height: 60px;
          background: linear-gradient(45deg, #3f51b5, #448aff);
          border: 1px solid #1a237e;
          opacity: 0.9;
        }
        
        .cube-front { transform: rotateY(0deg) translateZ(30px); }
        .cube-back { transform: rotateY(180deg) translateZ(30px); }
        .cube-right { transform: rotateY(90deg) translateZ(30px); }
        .cube-left { transform: rotateY(-90deg) translateZ(30px); }
        .cube-top { transform: rotateX(90deg) translateZ(30px); }
        .cube-bottom { transform: rotateX(-90deg) translateZ(30px); }
        
        .crystal {
          position: absolute;
          width: 12px;
          height: 12px;
          background: linear-gradient(45deg, #448aff, #3f51b5);
          transform-origin: center;
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        }
        
        .crystal-1 {
          animation: orbit 8s infinite linear;
          top: 20px;
          left: 50%;
          margin-left: -6px;
        }
        
        .crystal-2 {
          animation: orbit 10s infinite linear reverse;
          top: 50%;
          right: 20px;
          margin-top: -6px;
        }
        
        .crystal-3 {
          animation: orbit 12s infinite linear;
          bottom: 20px;
          left: 50%;
          margin-left: -6px;
        }
        
        .crystal-4 {
          animation: orbit 9s infinite linear reverse;
          top: 50%;
          left: 20px;
          margin-top: -6px;
        }
        
        .ring {
          position: absolute;
          border: 2px solid transparent;
          border-radius: 50%;
          top: 50%;
          left: 50%;
        }
        
        .ring-1 {
          width: 120px;
          height: 120px;
          margin: -60px 0 0 -60px;
          border-top-color: rgba(68, 138, 255, 0.6);
          border-right-color: rgba(68, 138, 255, 0.3);
          animation: ring-spin 15s infinite linear;
        }
        
        .ring-2 {
          width: 100px;
          height: 100px;
          margin: -50px 0 0 -50px;
          border-bottom-color: rgba(63, 81, 181, 0.5);
          border-left-color: rgba(63, 81, 181, 0.2);
          animation: ring-spin 12s infinite linear reverse;
        }
        
        .scene-text {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          z-index: 10;
        }
        
        .main-text {
          font-size: 18px;
          font-weight: bold;
          color: #448aff;
          margin-bottom: 5px;
          text-shadow: 0 0 10px rgba(68, 138, 255, 0.5);
        }
        
        .sub-text {
          font-size: 12px;
          color: #ffffff;
          opacity: 0.8;
          text-shadow: 0 0 5px rgba(255, 255, 255, 0.3);
        }
        
        .particle {
          position: absolute;
          width: 3px;
          height: 3px;
          background: #448aff;
          border-radius: 50%;
          animation: float-particle infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default ThreeScene;