<template>
  <div class="p-6">
    <el-card>
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold">Médicos</h2>
          <el-button type="primary" @click="handleCreate">
            <el-icon class="mr-1"><Plus /></el-icon>
            Nuevo Médico
          </el-button>
        </div>
      </template>

      <el-table :data="medicos" v-loading="loading" stripe>
        <el-table-column prop="IdMedico" label="ID" width="80" />
        <el-table-column prop="Nombre" label="Nombre" />
        <el-table-column prop="Apellido" label="Apellido" />
        <el-table-column prop="Especialidad" label="Especialidad" />
        <el-table-column prop="Telefono" label="Teléfono" />
        <el-table-column prop="Email" label="Email" />
        <el-table-column label="Acciones" width="180">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">Editar</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row.IdMedico)">
              Eliminar
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- Dialog para crear/editar -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? 'Editar Médico' : 'Nuevo Médico'"
      width="500px"
    >
      <el-form :model="form" label-width="120px">
        <el-form-item label="Nombre">
          <el-input v-model="form.Nombre" />
        </el-form-item>
        <el-form-item label="Apellido">
          <el-input v-model="form.Apellido" />
        </el-form-item>
        <el-form-item label="Especialidad">
          <el-input v-model="form.Especialidad" />
        </el-form-item>
        <el-form-item label="Teléfono">
          <el-input v-model="form.Telefono" />
        </el-form-item>
        <el-form-item label="Email">
          <el-input v-model="form.Email" type="email" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">Cancelar</el-button>
        <el-button type="primary" @click="handleSubmit">Guardar</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { medicosService, type Medico } from '../services/api'

const medicos = ref<Medico[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref<Partial<Medico>>({
  Nombre: '',
  Apellido: '',
  Especialidad: '',
  Telefono: '',
  Email: ''
})

const fetchMedicos = async () => {
  loading.value = true
  try {
    const response = await medicosService.getAll()
    medicos.value = response.data
  } catch (error) {
    ElMessage.error('Error al cargar médicos')
  } finally {
    loading.value = false
  }
}

const handleCreate = () => {
  isEdit.value = false
  form.value = {
    Nombre: '',
    Apellido: '',
    Especialidad: '',
    Telefono: '',
    Email: ''
  }
  dialogVisible.value = true
}

const handleEdit = (medico: Medico) => {
  isEdit.value = true
  form.value = { ...medico }
  dialogVisible.value = true
}

const handleSubmit = async () => {
  try {
    if (isEdit.value && form.value.IdMedico) {
      await medicosService.update(form.value.IdMedico, form.value)
      ElMessage.success('Médico actualizado exitosamente')
    } else {
      await medicosService.create(form.value as Omit<Medico, 'IdMedico'>)
      ElMessage.success('Médico creado exitosamente')
    }
    dialogVisible.value = false
    fetchMedicos()
  } catch (error) {
    ElMessage.error('Error al guardar médico')
  }
}

const handleDelete = async (id?: number) => {
  if (!id) return
  
  try {
    await ElMessageBox.confirm('¿Está seguro de eliminar este médico?', 'Confirmar', {
      type: 'warning'
    })
    await medicosService.delete(id)
    ElMessage.success('Médico eliminado exitosamente')
    fetchMedicos()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('Error al eliminar médico')
    }
  }
}

onMounted(() => {
  fetchMedicos()
})
</script>

