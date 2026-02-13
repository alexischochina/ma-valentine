<template>
  <div class="valentine-container" @mousemove="handleMouseMove">
    <!-- Éléments décoratifs Ghibli -->
    <div class="ghibli-decorations">
      <!-- Petites étoiles/lucioles style Ghibli -->
      <div v-for="i in 15" :key="'sparkle-' + i" class="ghibli-sparkle" :style="sparkleStyles[i - 1]">✨</div>
      
      <!-- Nuages doux -->
      <div class="cloud cloud-1">☁️</div>
      <div class="cloud cloud-2">☁️</div>
      <div class="cloud cloud-3">☁️</div>
    </div>

    <!-- Cœurs, cerises et fraises flottants -->
    <div class="floating-elements">
      <span v-for="i in 25" :key="i" class="floating-item" :style="floatingStyles[i - 1]">
        {{ getFloatingEmoji(i) }}
      </span>
    </div>

    <!-- Contenu principal -->
    <div v-if="!accepted" class="main-content">
      <div class="title-container">
        <span class="deco-left">🍓</span>
        <h1 class="title">{{ currentTitle }}</h1>
        <span class="deco-right">🍒</span>
      </div>
      
      <div class="question-container">
        <!-- Petite décoration Ghibli sur la carte -->
        <div class="card-decoration">
          <span>🌸</span>
          <span>🍃</span>
          <span>🌸</span>
        </div>
        
        <p class="question">Voudrais-tu être ma Valentine ? 💚</p>
        
        <div class="buttons-container">
          <button 
            class="btn btn-yes" 
            :style="{ transform: `translate(-50%, -50%) scale(${yesScale})` }"
            @click="handleYes"
          >
            Oui ! 💖
          </button>
          
          <button 
            class="btn btn-no"
            :style="{ 
              left: hasEscaped ? `${noButtonPos.x}px` : '75%',
              top: hasEscaped ? `${noButtonPos.y}px` : '50%',
              transform: hasEscaped ? 'none' : 'translate(-50%, -50%)'
            }"
            @mouseover="runAway"
            @click="runAway"
          >
            Non
          </button>
        </div>
        
      </div>
    </div>

    <!-- Écran de succès -->
    <div v-else class="success-container">
      <div class="success-decorations">
        <span>🌸</span><span>🍓</span><span>🍋</span><span>🍈</span><span>✨</span><span>🍒</span><span>🌸</span>
      </div>
      
      <h1 class="success-title">OUIII ! 🎉💚💖</h1>
      <p class="success-text">Je t'aime tellement ! 💕</p>
      
      <div class="gif-container">
        <div class="gif-frame">
          <img 
            src="/img/quick.jpg" 
            alt="Menu Quick" 
            class="love-gif"
          />
        </div>
        <NuxtLink to="/restaurant" class="btn btn-menu-quick">
          Récupérer mon menu quick
        </NuxtLink>
      </div>
      
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const accepted = ref(false)

// Pseudo-aléatoire avec arithmétique entière uniquement (garantit le même résultat Node/navigateur)
const seededInt = (index: number, seed: number, max: number) =>
  ((index * 2654435761 + seed * 2246822519) >>> 0) % max

// Styles déterministes pour éviter le "téléport" ET l'erreur d'hydratation SSR
const floatingStyles = ref<Record<string, string>[]>(
  Array.from({ length: 25 }, (_, i) => ({
    left: `${seededInt(i, 1, 100)}%`,
    animationDelay: `${seededInt(i, 2, 500) / 100}s`,
    animationDuration: `${4 + seededInt(i, 3, 600) / 100}s`,
    fontSize: `${0.8 + seededInt(i, 4, 150) / 100}rem`,
    opacity: String(0.4 + seededInt(i, 5, 40) / 100)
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
const yesScale = ref(1)
const noButtonPos = ref({ x: 200, y: 0 })
const mousePos = ref({ x: 0, y: 0 })
const runAwayCount = ref(0)
const hasEscaped = ref(false)

const titles = [
  "Ma louloute 💚",
  "S'il te plaît... 🥺",
  "Allez dis oui ! 💕",
  "Je t'en supplie 💖",
  "Tu es sûre ? 😢",
  "Regarde le bouton Oui... 👀",
  "Il est si beau ce bouton Oui ! ✨",
  "Clique sur Oui ! 💚",
]

const currentTitle = ref(titles[0])

const floatingEmojis = ['💚', '🍓', '🍒', '🍋', '🍈', '💗', '🌸', '💚', '🍓', '🍒', '🍋', '🍈', '✨', '🌿']

const handleMouseMove = (e: MouseEvent) => {
  mousePos.value = { x: e.clientX, y: e.clientY }
}

const runAway = () => {
  runAwayCount.value++
  hasEscaped.value = true
  
  // Augmenter la taille du bouton Oui
  yesScale.value = Math.min(yesScale.value + 0.15, 2.5)
  
  // Changer le titre
  currentTitle.value = titles[Math.min(runAwayCount.value, titles.length - 1)]
  
  // Faire fuir le bouton Non
  const container = document.querySelector('.buttons-container')
  const yesButton = document.querySelector('.btn-yes')
  
  if (container && yesButton) {
    const containerRect = container.getBoundingClientRect()
    const yesRect = yesButton.getBoundingClientRect()
    
    // Position de la souris relative au container
    const mouseX = mousePos.value.x - containerRect.left
    const mouseY = mousePos.value.y - containerRect.top
    
    // Zone du bouton Oui relative au container (avec marge de sécurité)
    const yesLeft = yesRect.left - containerRect.left - 20
    const yesRight = yesRect.right - containerRect.left + 20
    const yesTop = yesRect.top - containerRect.top - 20
    const yesBottom = yesRect.bottom - containerRect.top + 20
    
    const noButtonWidth = 80
    const noButtonHeight = 50
    const maxX = containerRect.width - noButtonWidth
    const maxY = 120
    const minY = -60
    
    // Zone d'exclusion autour de la souris : le bouton ne doit jamais être sous ou trop proche du curseur
    const mouseExclusionRadius = 80
    
    let newX, newY
    let attempts = 0
    let isValidPosition = false
    let bestFallback = { x: 0, y: 0, dist: -1 }
    
    do {
      newX = Math.random() * maxX
      newY = minY + Math.random() * (maxY - minY)
      attempts++
      
      // Vérifier que le bouton Non ne chevauche pas le bouton Oui
      const noLeft = newX
      const noRight = newX + noButtonWidth
      const noTop = newY
      const noBottom = newY + noButtonHeight
      
      const overlapsYes = !(noRight < yesLeft || noLeft > yesRight || noBottom < yesTop || noTop > yesBottom)
      
      // Le centre du bouton
      const noCenterX = newX + noButtonWidth / 2
      const noCenterY = newY + noButtonHeight / 2
      
      // Vérifier que la souris n'est PAS dans la zone du bouton (le bouton ne doit jamais être sous le curseur)
      const mouseInsideButton = mouseX >= noLeft && mouseX <= noRight && mouseY >= noTop && mouseY <= noBottom
      
      // Vérifier que le bouton est suffisamment loin de la souris (centre du bouton vs curseur)
      const distToMouse = Math.hypot(noCenterX - mouseX, noCenterY - mouseY)
      const tooCloseToMouse = mouseInsideButton || distToMouse < mouseExclusionRadius
      
      isValidPosition = !overlapsYes && !tooCloseToMouse
      
      // Garder la meilleure position de secours (la plus loin de la souris) si on n'en trouve pas de valide
      if (!overlapsYes && distToMouse > bestFallback.dist) {
        bestFallback = { x: newX, y: newY, dist: distToMouse }
      }
      
    } while (!isValidPosition && attempts < 100)
    
    noButtonPos.value = isValidPosition 
      ? { x: newX, y: newY } 
      : { x: bestFallback.x, y: bestFallback.y }
  }
}

const handleYes = () => {
  accepted.value = true
}


const getFloatingEmoji = (index: number) => {
  return floatingEmojis[index % floatingEmojis.length]
}

onMounted(() => {
  noButtonPos.value = { x: 200, y: 0 }
})
</script>
