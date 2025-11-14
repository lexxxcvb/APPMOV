<template>
  <div class="p-6">
    <el-card>
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold"> Pacientes</h2>
          <el-button type="primary" @click="handleCreate">
            <el-icon class="mr-1"><Plus /></el-icon>
            Nuevo Paciente
          </el-button>
        </div>
      </template>

      <el-table :data="pacientes" v-loading="loading" stripe>
        <el-table-column prop="IdPaciente" label="ID" width="80" />
        <el-table-column prop="Nombre" label="Nombre" />
        <el-table-column prop="Apellido" label="Apellido" />
        <el-table-column prop="FechaNacimiento" label="Fecha de Nacimiento" />
        <el-table-column prop="Genero" label="Género" />
        <el-table-column prop="Telefono" label="Teléfono" />
        <el-table-column prop="Email" label="Email" />
        <el-table-column label="Acciones" width="180">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">Editar</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row.IdPaciente)">
              Eliminar
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- Dialog para crear/editar -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? 'Editar Paciente' : 'Nuevo Paciente'"
      width="500px"
    >
      <el-form :model="form" label-width="140px">
        <el-form-item label="Nombre">
          <el-input v-model="form.Nombre" />
        </el-form-item>
        <el-form-item label="Apellido">
          <el-input v-model="form.Apellido" />
        </el-form-item>
        <el-form-item label="Fecha de Nacimiento">
          <el-date-picker
            v-model="form.FechaNacimiento"
            type="date"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="Género">
          <el-select v-model="form.Genero" style="width: 100%">
            <el-option label="Masculino" value="M" />
            <el-option label="Femenino" value="F" />
            <el-option label="Otro" value="O" />
          </el-select>
        </el-form-item>
        <el-form-item label="Teléfono">
          <el-input v-model="form.Telefono" />
        </el-form-item>
        <el-form-item label="Email">
          <el-input v-model="form.Email" type="email" />
        </el-form-item>
        <el-form-item label="Dirección">
          <el-input v-model="form.Direccion" type="textarea" />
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
import { pacientesService, type Paciente } from '../services/api'

const pacientes = ref<Paciente[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref<Partial<Paciente>>({
  Nombre: '',
  Apellido: '',
  FechaNacimiento: '',
  Genero: '',
  Telefono: '',
  Email: '',
  Direccion: ''
})

const fetchPacientes = async () => {
  loading.value = true
  try {
    const response = await pacientesService.getAll()
    pacientes.value = response.data
  } catch (error) {
    ElMessage.error('Error al cargar pacientes')
  } finally {
    loading.value = false
  }
}

const handleCreate = () => {
  isEdit.value = false
  form.value = {
    Nombre: '',
    Apellido: '',
    FechaNacimiento: '',
    Genero: '',
    Telefono: '',
    Email: '',
    Direccion: ''
  }
  dialogVisible.value = true
}

const handleEdit = (paciente: Paciente) => {
  isEdit.value = true
  form.value = { ...paciente }
  dialogVisible.value = true
}

const handleSubmit = async () => {
  try {
    if (isEdit.value && form.value.IdPaciente) {
      await pacientesService.update(form.value.IdPaciente, form.value)
      ElMessage.success('Paciente actualizado exitosamente')
    } else {
      await pacientesService.create(form.value as Omit<Paciente, 'IdPaciente'>)
      ElMessage.success('Paciente creado exitosamente')
    }
    dialogVisible.value = false
    fetchPacientes()
  } catch (error) {
    ElMessage.error('Error al guardar paciente')
  }
}

const handleDelete = async (id?: number) => {
  if (!id) return
  
  try {
    await ElMessageBox.confirm('¿Está seguro de eliminar este paciente?', 'Confirmar', {
      type: 'warning'
    })
    await pacientesService.delete(id)
    ElMessage.success('Paciente eliminado exitosamente')
    fetchPacientes()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('Error al eliminar paciente')
    }
  }
}

onMounted(() => {
  fetchPacientes()
})
</script>

