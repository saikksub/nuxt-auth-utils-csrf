<template>
  <div style="margin: 20px;">
    <input v-model="csrfToken" />
    <form @submit.prevent="onSubmit" style="margin-top: 10px;">
      <input v-model="formData.email" placeholder="Email" style="display: block;" />

      <input v-model="formData.password" placeholder="Password" type="password" style="display: block; margin-top: 10px;" />

      <button type="submit" style="margin-top: 10px;">
        Sign In
      </button>
    </form>

    <div v-if="message" style="width: fit-content; margin-top: 10px; background-color: green; padding: 10px; color: white">
      {{ message }}
    </div>

    <div v-if="error" style="width: fit-content; margin-top: 10px; background-color: red; padding: 10px; color: white">
      {{ error }}
    </div>

    <button type="button" style="margin-top: 20px; padding: 10px;" @click="onPing">
      Ping
    </button>
  </div>
</template>

<script setup>
const error = ref('')
const message = ref('')
const csrfToken = ref('')

const { user, fetch: fetchUserSession } = useUserSession()

const formData = reactive({
  email: 'test@gmail.com',
  password: 'test1234'
})

const onSubmit = function () {
  $fetch('/api/signin', {
    method: 'POST',
    body: formData
  })
    .then((res) => {
      csrfToken.value = res.csrfToken
    })
    .then(() => {
      fetchUserSession()
    })
}

const onPing = function () {
  message.value = ''
  error.value = ''

  $fetch('/api/ping', {
    headers: {
      'x-csrf-token': csrfToken.value
    }
  })
    .then((res) => {
      message.value = res.message
    })
    .catch((err) => {
      error.value = err.response.statusText
    })
}
</script>
