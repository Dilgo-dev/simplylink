<template>
  <div class="bg-gray-900 font-sans overflow-x-hidden text-white">
    <!-- Navigation -->
    <nav class="absolute top-0 w-full z-30 p-6">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <div class="text-xl font-semibold tracking-tighter">SIMPLYLINK</div>

        <div class="hidden md:flex space-x-8 text-gray-300">
          <a href="#" class="hover:text-white transition-colors">Features</a>
          <a href="#" class="hover:text-white transition-colors">Pricing</a>
          <a href="#" class="hover:text-white transition-colors">Security</a>
        </div>

        <button class="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" stroke-width="1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-screen overflow-hidden bg-gray-900">
      <!-- Animated Gradient Background -->
      <div class="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 animate-gradient"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-teal-500/15 to-emerald-500/10 animate-gradient-slow"></div>

      <!-- Overlay -->
      <div class="absolute inset-0 bg-gray-900/30"></div>

      <!-- Content -->
      <div class="relative z-20 flex items-center justify-center min-h-screen px-6">
        <div class="max-w-5xl mx-auto text-center">
          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: 100, duration: 800 } }"
            class="inline-flex items-center text-xs text-gray-300 bg-gray-800/60 border border-gray-700/50 rounded-full mb-8 px-3 py-1 backdrop-blur-sm"
          >
            Encrypted Sync
          </div>

          <h1
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: 200, duration: 900 } }"
            class="tracking-tight md:text-7xl lg:text-8xl text-5xl font-semibold mb-6"
          >
            Save&nbsp;
            <span class="block bg-clip-text text-transparent bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-400 pb-2">
              Every Link Securely
            </span>
          </h1>

          <p
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: 300, duration: 1000 } }"
            class="md:text-2xl text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12"
          >
            Simplylink keeps all your important URLs in a private, encrypted vault—accessible anywhere, only by you.
          </p>

          <!-- CTAs -->
          <div
            v-motion
            :initial="{ opacity: 0, y: 20, scale: 0.95 }"
            :enter="{ opacity: 1, y: 0, scale: 1, transition: { delay: 400, duration: 1100 } }"
            class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <button
              v-motion
              :initial="{ scale: 1 }"
              :hovered="{ scale: 1.05 }"
              class="transition-all duration-200 transform shadow-emerald-500/25 font-semibold text-white bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500 rounded-lg px-8 py-4 shadow-lg"
            >
              Get Started Free
            </button>
            <button class="px-8 py-4 bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 text-white font-semibold rounded-lg hover:bg-gray-700/60 transition-all duration-200">
              Watch Overview
            </button>
          </div>

          <!-- Features -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <!-- Secure Storage -->
            <div
              v-motion
              :initial="{ opacity: 0, y: 30 }"
              :enter="{ opacity: 1, y: 0, transition: { delay: 500, duration: 900 } }"
              :hovered="{ y: -4, transition: { duration: 200 } }"
              class="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-xl p-6 hover:bg-gray-700/40 transition-all duration-300 cursor-pointer"
            >
              <div class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg mb-4 flex items-center justify-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-white" stroke-width="1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
              </div>
              <h3 class="font-semibold text-lg mb-2">Secure Storage</h3>
              <p class="text-gray-400 text-sm">End-to-end encryption ensures nobody but you can read your links.</p>
            </div>

            <!-- Smart Organization -->
            <div
              v-motion
              :initial="{ opacity: 0, y: 30 }"
              :enter="{ opacity: 1, y: 0, transition: { delay: 600, duration: 900 } }"
              :hovered="{ y: -4, transition: { duration: 200 } }"
              class="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-xl p-6 hover:bg-gray-700/40 transition-all duration-300 cursor-pointer"
            >
              <div class="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg mb-4 flex items-center justify-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-white" stroke-width="1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h5l2 3h9a2 2 0 012 2v7a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
                </svg>
              </div>
              <h3 class="font-semibold text-lg mb-2">Smart Organization</h3>
              <p class="text-gray-400 text-sm">Tags, folders and powerful search keep everything tidy and easy to find.</p>
            </div>

            <!-- Controlled Sharing -->
            <div
              v-motion
              :initial="{ opacity: 0, y: 30 }"
              :enter="{ opacity: 1, y: 0, transition: { delay: 700, duration: 900 } }"
              :hovered="{ y: -4, transition: { duration: 200 } }"
              class="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-xl p-6 hover:bg-gray-700/40 transition-all duration-300 cursor-pointer"
            >
              <div class="w-12 h-12 bg-gradient-to-br from-cyan-500 to-emerald-600 rounded-lg mb-4 flex items-center justify-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-white" stroke-width="1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </div>
              <h3 class="font-semibold text-lg mb-2">Controlled Sharing</h3>
              <p class="text-gray-400 text-sm">Share selected links with teammates using expiring, permissioned links.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div class="flex flex-col items-center text-gray-400">
          <span class="text-sm mb-2">Scroll to explore</span>
          <div class="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <div class="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Lightweight component - no heavy canvas animations
</script>

<style scoped>
@keyframes gradient {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

@keyframes gradient-slow {
  0% {
    background-position: 0% 0%;
  }
  25% {
    background-position: 100% 100%;
  }
  50% {
    background-position: 0% 100%;
  }
  75% {
    background-position: 100% 0%;
  }
  100% {
    background-position: 0% 0%;
  }
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient 8s ease infinite;
}

.animate-gradient-slow {
  background-size: 400% 400%;
  animation: gradient-slow 12s ease infinite;
}
</style>