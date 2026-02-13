<template>
  <div class="restaurant-container">
    <div class="ghibli-decorations">
      <div v-for="i in 15" :key="'sparkle-' + i" class="ghibli-sparkle" :style="sparkleStyles[i - 1]">✨</div>
      <div class="cloud cloud-1">☁️</div>
      <div class="cloud cloud-2">☁️</div>
      <div class="cloud cloud-3">☁️</div>
    </div>

    <div class="ghibli-gifs">
      <img src="https://media.giphy.com/media/JyDMX1pVgdHl6/giphy.gif" alt="Totoro" class="ghibli-gif gif-1" />
      <img src="https://media.giphy.com/media/3TZgJXiwbdbLG/giphy.gif" alt="Totoro" class="ghibli-gif gif-2" />
      <img src="https://media.giphy.com/media/Lo6BKNnNjKFy4A0Gc8/giphy.gif" alt="Ghibli" class="ghibli-gif gif-3" />
      <img src="https://media.giphy.com/media/omHPYZttAVAAw/giphy.gif" alt="Ghibli walking" class="ghibli-gif gif-4" />
      <img src="https://media.giphy.com/media/E549VaHiMjknS/giphy.gif" alt="Ghibli sleeping" class="ghibli-gif gif-5" />
      <img src="https://media.giphy.com/media/V0Xds46wsXco73KJsY/giphy.gif" alt="Spirited Away" class="ghibli-gif gif-6" />
      <img src="https://media.giphy.com/media/KXECBV0GkdCX6/giphy.gif" alt="Kiki" class="ghibli-gif gif-7" />
      <img src="https://media.giphy.com/media/Jkk64Xj64mcfu/giphy.gif" alt="Calcifer cooking" class="ghibli-gif gif-8" />
      <img src="https://media.giphy.com/media/9lyuDkgZJ4OBO/giphy.gif" alt="Ghibli cute" class="ghibli-gif gif-9" />
      <img src="https://media.giphy.com/media/j9jShLBEYbcHj0DIKA/giphy.gif" alt="Spirited Away" class="ghibli-gif gif-10" />
    </div>

    <div class="marie-photos">
      <img src="/img/marie-1.JPG" alt="Marie" class="marie-photo marie-photo-1" />
      <img src="/img/marie-2.JPG" alt="Marie" class="marie-photo marie-photo-2" />
      <img src="/img/marie-3.JPG" alt="Marie" class="marie-photo marie-photo-3" />
    </div>

    <div class="ghibli-emojis">
      <span class="ghibli-emoji emoji-1">🌿</span>
      <span class="ghibli-emoji emoji-2">🍃</span>
      <span class="ghibli-emoji emoji-3">🌸</span>
      <span class="ghibli-emoji emoji-4">🍋</span>
      <span class="ghibli-emoji emoji-5">🍈</span>
      <span class="ghibli-emoji emoji-6">✨</span>
      <span class="ghibli-emoji emoji-7">🍂</span>
      <span class="ghibli-emoji emoji-8">🌙</span>
      <span class="ghibli-emoji emoji-9">🦋</span>
      <span class="ghibli-emoji emoji-10">🍒</span>
      <span class="ghibli-emoji emoji-11">🍓</span>
      <span class="ghibli-emoji emoji-12">💚</span>
    </div>

    <div class="envelope-scene">
      <div
        class="envelope-wrapper"
        :class="{ 'envelope-wrapper--hidden': animationComplete }"
      >
        <div class="envelope">
          <div class="envelope-body"></div>
          <div class="envelope-flap"></div>
        </div>
      </div>
      <div
        class="shared-image-wrapper"
        :class="{ 'shared-image-wrapper--final': animationComplete }"
      >
        <div class="restaurant-image-frame">
          <img
            src="/img/restaurant.jpg"
            alt="Le Pavé - Restaurant"
            class="restaurant-image"
          />
        </div>
      </div>
    </div>

    <div class="restaurant-content" :class="{ 'content-visible': animationComplete }">
      <div class="title-with-gifs">
        <img src="https://media.giphy.com/media/C3gZCY92Cwyxq/giphy.gif" alt="Totoro" class="title-gif title-gif-left" />
        <h1 class="restaurant-title">RDV au Pavé à 18h45 ma chérie !!! 🍽️💕</h1>
        <img src="https://media.giphy.com/media/11D0XkJInM2ssU/giphy.gif" alt="Ghibli" class="title-gif title-gif-right" />
      </div>
      <div class="restaurant-image-frame restaurant-image-frame--spacer" aria-hidden="true" />
    </div>

    <div class="elements-rain">
      <span v-for="i in 40" :key="i" class="rain-item" :style="rainStyles[i - 1]">
        {{ rainEmojis[(i - 1) % rainEmojis.length] }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import confetti from 'canvas-confetti'

definePageMeta({ ssr: false })

const animationComplete = ref(false)

const rainEmojis = ['💚', '🍓', '🍒', '🍋', '🍈', '💗', '💖', '💕', '🌸', '✨', '💓']

// Pseudo-aléatoire avec arithmétique entière (hydratation SSR)
const seededInt = (index: number, seed: number, max: number) =>
  ((index * 2654435761 + seed * 2246822519) >>> 0) % max

const rainStyles = ref<Record<string, string>[]>(
  Array.from({ length: 40 }, (_, i) => ({
    left: `${seededInt(i, 6, 100)}%`,
    animationDelay: `${seededInt(i, 7, 200) / 100}s`,
    animationDuration: `${2 + seededInt(i, 8, 300) / 100}s`,
    fontSize: `${1 + seededInt(i, 9, 200) / 100}rem`
  }))
)

const sparkleStyles = ref<Record<string, string>[]>(
  Array.from({ length: 15 }, (_, i) => ({
    left: `${5 + seededInt(i, 10, 90)}%`,
    top: `${5 + seededInt(i, 11, 90)}%`,
    animationDelay: `${seededInt(i, 12, 300) / 100}s`,
    fontSize: `${0.5 + seededInt(i, 13, 100) / 100}rem`
  }))
)

onMounted(() => {
  // Animation enveloppe : 3.5s (ouverture flap 1s, sortie photo 1.2s, pause finale 1s)
  setTimeout(() => {
    animationComplete.value = true
  }, 3500)

  const colors = ['#4ade80', '#22c55e', '#16a34a', '#ff69b4', '#ff1493', '#ff6b9d', '#ef4444', '#f87171']
  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

  // Confettis au moment où la photo apparaît (1.2s = début de l'animation photo-emerge)
  setTimeout(() => {
    const duration = 5000
    const animationEnd = Date.now() + duration

    confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 }, colors })

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now()
      if (timeLeft <= 0) {
        clearInterval(interval)
        return
      }
      const particleCount = 50 * (timeLeft / duration)
      confetti({ particleCount, startVelocity: 30, spread: 360, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors })
      confetti({ particleCount, startVelocity: 30, spread: 360, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors })
    }, 250)
  }, 1200)
})
</script>

<style scoped>
.restaurant-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #fce4ec 0%, #e8f5e9 30%, #fff5f5 60%, #e8f5e9 100%);
  font-family: 'Poppins', sans-serif;
  position: relative;
  overflow: hidden;
}

/* GIFs Ghibli dispersés */
.ghibli-gifs {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 3;
}

.ghibli-gif {
  position: absolute;
  border-radius: 12px;
  object-fit: cover;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  animation: gif-float 5s ease-in-out infinite;
  opacity: 0.9;
}

.ghibli-gif.gif-1 { left: 2%; top: 8%; width: 80px; height: 80px; animation-delay: 0s; }
.ghibli-gif.gif-2 { right: 3%; top: 12%; width: 70px; height: 70px; animation-delay: 0.5s; }
.ghibli-gif.gif-3 { left: 5%; top: 35%; width: 90px; height: 90px; animation-delay: 1s; }
.ghibli-gif.gif-4 { right: 5%; top: 40%; width: 65px; height: 65px; animation-delay: 0.3s; }
.ghibli-gif.gif-5 { left: 3%; bottom: 25%; width: 75px; height: 75px; animation-delay: 0.8s; }
.ghibli-gif.gif-6 { right: 2%; bottom: 30%; width: 85px; height: 85px; animation-delay: 0.2s; }
.ghibli-gif.gif-7 { left: 25%; top: 5%; width: 60px; height: 60px; animation-delay: 1.2s; }
.ghibli-gif.gif-8 { right: 25%; top: 8%; width: 70px; height: 70px; animation-delay: 0.6s; }
.ghibli-gif.gif-9 { left: 15%; bottom: 8%; width: 80px; height: 80px; animation-delay: 0.4s; }
.ghibli-gif.gif-10 { right: 18%; bottom: 12%; width: 65px; height: 65px; animation-delay: 0.9s; }

@keyframes gif-float {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-8px) scale(1.05); }
}

/* Photos Marie éparpillées */
.marie-photos {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 4;
}

.marie-photo {
  position: absolute;
  border-radius: 16px;
  object-fit: cover;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  animation: marie-float 6s ease-in-out infinite;
  opacity: 0.95;
}

.marie-photo-1 { left: 5%; top: 12%; width: 320px; height: 215px; animation: marie-float-1 6s ease-in-out infinite; }
.marie-photo-2 { right: 8%; top: 55%; width: 290px; height: 195px; animation: marie-float-2 6s ease-in-out infinite 0.7s; }
.marie-photo-3 { left: 18%; bottom: 15%; width: 300px; height: 200px; animation: marie-float-3 6s ease-in-out infinite 0.3s; }

@keyframes marie-float-1 {
  0%, 100% { transform: translateY(0) rotate(-8deg); }
  50% { transform: translateY(-10px) rotate(-8deg); }
}
@keyframes marie-float-2 {
  0%, 100% { transform: translateY(0) rotate(6deg); }
  50% { transform: translateY(-10px) rotate(6deg); }
}
@keyframes marie-float-3 {
  0%, 100% { transform: translateY(0) rotate(-4deg); }
  50% { transform: translateY(-10px) rotate(-4deg); }
}

/* Emojis Ghibli dispersés un peu partout */
.ghibli-emojis {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}

.ghibli-emoji {
  position: absolute;
  font-size: 1.5rem;
  animation: ghibli-float 4s ease-in-out infinite;
  opacity: 0.8;
}

.ghibli-emoji.emoji-1 { left: 8%; top: 15%; animation-delay: 0s; }
.ghibli-emoji.emoji-2 { left: 92%; top: 20%; animation-delay: 0.5s; }
.ghibli-emoji.emoji-3 { left: 5%; top: 45%; animation-delay: 1s; }
.ghibli-emoji.emoji-4 { left: 88%; top: 35%; animation-delay: 0.3s; }
.ghibli-emoji.emoji-5 { left: 15%; top: 75%; animation-delay: 0.5s; }
.ghibli-emoji.emoji-6 { left: 85%; top: 70%; animation-delay: 0.8s; }
.ghibli-emoji.emoji-7 { left: 75%; top: 15%; animation-delay: 0.2s; }
.ghibli-emoji.emoji-8 { left: 25%; top: 25%; animation-delay: 1.2s; }
.ghibli-emoji.emoji-9 { left: 70%; top: 50%; animation-delay: 0.6s; }
.ghibli-emoji.emoji-10 { left: 10%; top: 60%; animation-delay: 0.4s; }
.ghibli-emoji.emoji-11 { left: 90%; top: 85%; animation-delay: 0.9s; }
.ghibli-emoji.emoji-12 { left: 50%; top: 10%; animation-delay: 0.7s; }

@keyframes ghibli-float {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-10px) scale(1.1); }
}

/* Animation enveloppe */
.envelope-scene {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  background: transparent;
  pointer-events: none;
}

.envelope-wrapper {
  position: relative;
  width: 280px;
  height: 200px;
  perspective: 800px;
  animation: envelope-appear 0.5s ease-out forwards;
}

@keyframes envelope-appear {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.envelope {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  transform-style: preserve-3d;
}

.envelope-body {
  position: absolute;
  bottom: 0;
  width: 260px;
  height: 180px;
  background: linear-gradient(145deg, #f5e6d3 0%, #e8d4b8 50%, #ddc9a8 100%);
  border-radius: 4px;
  box-shadow: 
    inset 0 2px 4px rgba(255, 255, 255, 0.5),
    0 8px 25px rgba(0, 0, 0, 0.2),
    0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(139, 90, 43, 0.3);
}

.envelope-flap {
  position: absolute;
  top: 0;
  left: 50%;
  margin-left: -130px;
  width: 0;
  height: 0;
  border-left: 130px solid transparent;
  border-right: 130px solid transparent;
  border-top: 95px solid #e8d4b8;
  transform-origin: center top;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.15);
  z-index: 10;
  animation: envelope-flap-open 1s ease-in-out 0.5s forwards;
}

@keyframes envelope-flap-open {
  0% { transform: rotateX(0deg); }
  100% { transform: rotateX(120deg); }
}

.shared-image-wrapper {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) translateZ(50px) scale(0.4);
  width: 440px;
  aspect-ratio: 440 / 307;
  overflow: visible;
  z-index: 50;
  opacity: 0;
  pointer-events: none;
  animation: image-emerge 1.8s ease-out 1.2s forwards;
}

.shared-image-wrapper .restaurant-image-frame {
  width: 100%;
  height: 100%;
  padding: 20px;
  background: linear-gradient(135deg, #4ade80, #22c55e, #ff69b4, #ff6b9d);
  border-radius: 25px;
  box-shadow: 0 0 20px rgba(34, 197, 94, 0.5);
  box-sizing: border-box;
}

.shared-image-wrapper .restaurant-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 15px;
}

.shared-image-wrapper--final {
  width: 440px;
}

@keyframes image-emerge {
  0% {
    top: 50%;
    transform: translate(-50%, -50%) translateZ(50px) scale(0.4);
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  100% {
    top: 55%;
    transform: translate(-50%, -50%) translateZ(50px) scale(1);
    opacity: 1;
  }
}

.envelope-scene {
  pointer-events: none;
}

.envelope-scene .shared-image-wrapper--final {
  pointer-events: auto;
}

.envelope-wrapper--hidden {
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.6s ease, visibility 0.6s ease;
}

.restaurant-content {
  text-align: center;
  padding: 2rem;
  position: relative;
  z-index: 10;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s;
}

.restaurant-content.content-visible {
  opacity: 1;
  transform: translateY(0);
}

.title-with-gifs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.title-gif {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  object-fit: cover;
  animation: gif-float 4s ease-in-out infinite;
}

.title-gif-left { animation-delay: 0s; }
.title-gif-right { animation-delay: 0.5s; }

.restaurant-title {
  font-family: 'Dancing Script', cursive;
  font-size: 3rem;
  color: #22c55e;
  margin-bottom: 2rem;
  animation: restaurant-pulse 1.5s ease-in-out infinite;
}

@keyframes restaurant-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.restaurant-image-frame {
  padding: 20px;
  background: linear-gradient(135deg, #4ade80, #22c55e, #ff69b4, #ff6b9d);
  border-radius: 25px;
  display: inline-block;
  animation: frame-glow 2s ease-in-out infinite;
}

.restaurant-image-frame--spacer {
  width: 440px;
  height: 307px;
  visibility: hidden;
  animation: none;
}

@keyframes frame-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.5); }
  50% { box-shadow: 0 0 40px rgba(255, 105, 180, 0.5); }
}

.restaurant-image {
  max-width: 100%;
  width: 400px;
  height: auto;
  border-radius: 15px;
  display: block;
}

@media (max-width: 600px) {
  .restaurant-title {
    font-size: 2rem;
  }
  
  .restaurant-image {
    width: 100%;
    max-width: 300px;
  }

  .ghibli-gif {
    width: 50px !important;
    height: 50px !important;
  }

  .marie-photo {
    width: 200px !important;
    height: 135px !important;
  }

  .title-gif {
    width: 45px;
    height: 45px;
  }
}
</style>
