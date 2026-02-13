<template>
  <NuxtPage />
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&family=Poppins:wght@400;600&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  overflow: hidden;
}

.valentine-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #fce4ec 0%, #e8f5e9 30%, #fff5f5 60%, #e8f5e9 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Poppins', sans-serif;
  position: relative;
  overflow: hidden;
}

/* Décorations Ghibli */
.ghibli-decorations {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

/* Lucioles/étoiles Ghibli */
.ghibli-sparkle {
  position: absolute;
  animation: sparkle-float 4s ease-in-out infinite;
  opacity: 0.7;
}

@keyframes sparkle-float {
  0%, 100% { 
    transform: translateY(0) scale(1);
    opacity: 0.4;
  }
  50% { 
    transform: translateY(-15px) scale(1.3);
    opacity: 1;
  }
}

/* Nuages doux */
.cloud {
  position: absolute;
  font-size: 4rem;
  opacity: 0.3;
  animation: cloud-drift 20s linear infinite;
}

.cloud-1 { top: 10%; left: -10%; animation-delay: 0s; }
.cloud-2 { top: 25%; left: -10%; animation-delay: 7s; font-size: 3rem; }
.cloud-3 { top: 5%; left: -10%; animation-delay: 14s; font-size: 5rem; }

@keyframes cloud-drift {
  from { transform: translateX(0); }
  to { transform: translateX(120vw); }
}

/* Éléments flottants */
.floating-elements {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  z-index: 2;
}

.floating-item {
  position: absolute;
  top: -50px;
  animation: float-down linear infinite;
}

@keyframes float-down {
  0% {
    transform: translateY(-100px) rotate(0deg) translateX(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  50% {
    transform: translateY(50vh) rotate(180deg) translateX(20px);
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(360deg) translateX(-20px);
    opacity: 0;
  }
}

/* Contenu principal */
.main-content {
  text-align: center;
  z-index: 10;
  padding: 2rem;
}

.title-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  min-height: 5.5rem;
}

.deco-left, .deco-right {
  font-size: 2.5rem;
  animation: fruit-bounce 1s ease-in-out infinite;
}

.deco-right {
  animation-delay: 0.5s;
}

@keyframes fruit-bounce {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(10deg); }
}

.title {
  font-family: 'Dancing Script', cursive;
  font-size: 3.5rem;
  color: #22c55e;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.question-container {
  width: 700px;
  max-width: 100%;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.95);
  padding: 2.5rem 4rem;
  border-radius: 30px;
  box-shadow: 0 20px 60px rgba(34, 197, 94, 0.2);
  border: 3px solid #4ade80;
  position: relative;
  overflow: visible;
}

.card-decoration {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  font-size: 1.5rem;
  background: white;
  padding: 0 1rem;
  border-radius: 20px;
}

.question {
  font-size: 2rem;
  color: #374151;
  margin-bottom: 1.5rem;
  font-weight: 600;
}

.buttons-container {
  position: relative;
  min-height: 120px;
  width: 400px;
  margin: 0 auto;
  padding: 1rem 0;
}

.btn {
  padding: 1rem 2.5rem;
  font-size: 1.3rem;
  font-weight: 600;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Poppins', sans-serif;
}

.btn-yes {
  background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
  color: white;
  box-shadow: 0 10px 30px rgba(34, 197, 94, 0.4);
  z-index: 5;
  position: absolute;
  left: 25%;
  top: 50%;
  transform-origin: center center;
}

.btn-yes:hover {
  box-shadow: 0 15px 40px rgba(34, 197, 94, 0.6);
  filter: brightness(1.1);
}

.btn-no {
  background: linear-gradient(135deg, #f87171 0%, #ef4444 100%);
  color: white;
  box-shadow: 0 5px 15px rgba(239, 68, 68, 0.3);
  transition: left 0.2s ease-out, top 0.2s ease-out, transform 0.2s ease-out;
  position: absolute;
}

/* Écran de succès */
.success-container {
  text-align: center;
  z-index: 10;
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
}

.success-decorations {
  font-size: 2rem;
  margin-bottom: 1rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.success-decorations span {
  animation: success-pop 0.5s ease-out forwards;
  opacity: 0;
}

.success-decorations span:nth-child(1) { animation-delay: 0.1s; }
.success-decorations span:nth-child(2) { animation-delay: 0.2s; }
.success-decorations span:nth-child(3) { animation-delay: 0.3s; }
.success-decorations span:nth-child(4) { animation-delay: 0.4s; }
.success-decorations span:nth-child(5) { animation-delay: 0.5s; }

@keyframes success-pop {
  from { opacity: 0; transform: scale(0) rotate(-180deg); }
  to { opacity: 1; transform: scale(1) rotate(0deg); }
}

.success-title {
  font-family: 'Dancing Script', cursive;
  font-size: 4rem;
  color: #22c55e;
  margin-bottom: 1rem;
  animation: celebratePulse 0.5s ease-in-out infinite;
}

@keyframes celebratePulse {
  0%, 100% { transform: scale(1) rotate(-2deg); }
  50% { transform: scale(1.1) rotate(2deg); }
}

.success-text {
  font-size: 2rem;
  color: #374151;
  margin-bottom: 2rem;
}

.gif-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.btn-menu-quick {
  text-decoration: none;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;
  color: white !important;
  box-shadow: 0 10px 30px rgba(217, 119, 6, 0.4);
  position: relative !important;
  left: auto !important;
  top: auto !important;
  transform: none !important;
}

.btn-menu-quick:hover {
  box-shadow: 0 15px 40px rgba(217, 119, 6, 0.6);
  filter: brightness(1.1);
}

.gif-frame {
  padding: 15px;
  background: linear-gradient(135deg, #4ade80, #22c55e, #ff69b4, #ff6b9d);
  border-radius: 25px;
  animation: frame-glow 2s ease-in-out infinite;
}

@keyframes frame-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.5); }
  50% { box-shadow: 0 0 40px rgba(255, 105, 180, 0.5); }
}

.love-gif {
  width: 150px;
  height: auto;
  border-radius: 15px;
  display: block;
}

/* Pluie d'éléments sur l'écran de succès */
.elements-rain {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  z-index: 5;
}

.rain-item {
  position: absolute;
  top: -50px;
  animation: rain-fall linear infinite;
}

@keyframes rain-fall {
  0% {
    transform: translateY(-100px) rotate(0deg);
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
  }
}

/* Responsive */
@media (max-width: 600px) {
  .title-container {
    min-height: 5rem;
  }
  
  .title {
    font-size: 2.5rem;
  }
  
  .deco-left, .deco-right {
    font-size: 1.5rem;
  }
  
  .question {
    font-size: 1.3rem;
  }
  
  .question-container {
    width: 320px;
    padding: 2rem 1.5rem;
    margin: 1rem auto;
  }
  
  .buttons-container {
    width: 280px;
  }
  
  .btn {
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
  }
  
  .success-title {
    font-size: 2.5rem;
  }
  
  .love-gif {
    width: 200px;
  }
  
}
</style>
