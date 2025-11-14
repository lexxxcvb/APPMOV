<template>
  <div class="p-6">
    <el-card>
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold">Gestión de Citas</h2>
          <el-button type="primary" @click="handleCreate">
            <el-icon class="mr-1"><Plus /></el-icon>
            Nueva Cita
          </el-button>
        </div>
      </template>

      <el-table :data="citas" v-loading="loading" stripe>
        <el-table-column prop="IdCita" label="ID" width="80" />
        <el-table-column prop="IdPaciente" label="ID Paciente" width="120" />
        <el-table-column prop="IdMedico" label="ID Médico" width="120" />
        <el-table-column prop="FechaHora" label="Fecha y Hora" />
        <el-table-column prop="Motivo" label="Motivo" />
        <el-table-column prop="Estado" label="Estado" />
        <el-table-column label="Acciones" width="180">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">Editar</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row.IdCita)">
              Eliminar
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- Dialog para crear/editar -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? 'Editar Cita' : 'Nueva Cita'"
      width="500px"
    >
      <el-form :model="form" label-width="140px">
        <el-form-item label="Paciente (ID)">
          <el-input-number v-model="form.IdPaciente" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="Médico (ID)">
          <el-input-number v-model="form.IdMedico" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="Fecha y Hora">
          <el-date-picker
            v-model="form.FechaHora"
            type="datetime"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="Motivo">
          <el-input v-model="form.Motivo" type="textarea" />
        </el-form-item>
        <el-form-item label="Estado">
          <el-select v-model="form.Estado" style="width: 100%">
            <el-option label="Programada" value="Programada" />
            <el-option label="Completada" value="Completada" />
            <el-option label="Cancelada" value="Cancelada" />
          </el-select>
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
import { citasService, type Cita } from '../services/api'

const citas = ref<Cita[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref<Partial<Cita>>({
  IdPaciente: 1,
  IdMedico: 1,
  FechaHora: '',
  Motivo: '',
  Estado: 'Programada'
})

const fetchCitas = async () => {
  loading.value = true
  try {
    const response = await citasService.getAll()
    citas.value = response.data
  } catch (error) {
    ElMessage.error('Error al cargar citas')
  } finally {
    loading.value = false
  }
}

const handleCreate = () => {
  isEdit.value = false
  form.value = {
    IdPaciente: 1,
    IdMedico: 1,
    FechaHora: '',
    Motivo: '',
    Estado: 'Programada'
  }
  dialogVisible.value = true
}

const handleEdit = (cita: Cita) => {
  isEdit.value = true
  form.value = { ...cita }
  dialogVisible.value = true
}

const handleSubmit = async () => {
  try {
    if (isEdit.value && form.value.IdCita) {
      await citasService.update(form.value.IdCita, form.value)
      ElMessage.success('Cita actualizada exitosamente')
    } else {
      await citasService.create(form.value as Omit<Cita, 'IdCita'>)
      ElMessage.success('Cita creada exitosamente')
    }
    dialogVisible.value = false
    fetchCitas()
  } catch (error) {
    ElMessage.error('Error al guardar cita')
  }
}

const handleDelete = async (id?: number) => {
  if (!id) return
  
  try {
    await ElMessageBox.confirm('¿Está seguro de eliminar esta cita?', 'Confirmar', {
      type: 'warning'
    })
    await citasService.delete(id)
    ElMessage.success('Cita eliminada exitosamente')
    fetchCitas()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('Error al eliminar cita')
    }
  }
}

onMounted(() => {
  fetchCitas()
})
</script>

