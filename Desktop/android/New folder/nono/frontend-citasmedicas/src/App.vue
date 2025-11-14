<template>
  <el-container class="min-h-screen">
    <el-header class="bg-blue-600 text-white flex items-center justify-between shadow-md">
      <h1 class="text-2xl font-bold">Sistema de Citas Médicas</h1>
      <el-menu
        mode="horizontal"
        :default-active="activeIndex"
        class="bg-blue-600 border-none"
        text-color="#fff"
        active-text-color="#ffd04b"
        @select="handleSelect"
      >
        <el-menu-item index="home">
          <el-icon><HomeFilled /></el-icon>
          <span>Inicio</span>
        </el-menu-item>
        <el-menu-item index="pacientes">
          <el-icon><User /></el-icon>
          <span>Pacientes</span>
        </el-menu-item>
        <el-menu-item index="medicos">
          <el-icon><Avatar /></el-icon>
          <span>Médicos</span>
        </el-menu-item>
        <el-menu-item index="citas">
          <el-icon><Calendar /></el-icon>
          <span>Citas</span>
        </el-menu-item>
      </el-menu>
    </el-header>
    <el-main>
      <router-view />
    </el-main>
  </el-container>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { HomeFilled, User, Avatar, Calendar } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const activeIndex = ref('home')

const handleSelect = (key: string) => {
  const routes: Record<string, string> = {
    home: '/',
    pacientes: '/pacientes',
    medicos: '/medicos',
    citas: '/citas'
    
  }
  router.push(routes[key] || '/')
}

watch(() => route.path, (path) => {
  if (path === '/') activeIndex.value = 'home'
  else if (path.startsWith('/pacientes')) activeIndex.value = 'pacientes'
  else if (path.startsWith('/medicos')) activeIndex.value = 'medicos'
  else if (path.startsWith('/citas')) activeIndex.value = 'citas'
}, { immediate: true })
</script>

<style scoped>
.el-header {
  padding: 0;
  display: flex;
  align-items: center;
}

.el-header h1 {
  margin: 0 20px;
}

:deep(.el-menu--horizontal) {
  border-bottom: none;
}

:deep(.el-menu--horizontal .el-menu-item) {
  color: #fff;
}

:deep(.el-menu--horizontal .el-menu-item:hover) {
  background-color: rgba(255, 255, 255, 0.1);
}

:deep(.el-menu--horizontal .el-menu-item.is-active) {
  color: #ffd04b;
  border-bottom-color: #ffd04b;
}
</style>

