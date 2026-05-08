const form = document.querySelector('.form-test-drive')

form.addEventListener('submit', (event) => {
    event.preventDefault()

    let data = {}

    let isValid = true

    for (let { name, value } of form.elements) {
        if (name) {
            if (value.trim() === "") {
                alert(`Поле ${name} не заполнено`)
                isValid = false
                break
            }
            data[name] = value
        }
    }
    if (!isValid) return

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data)
    })
        .then(response => {
            if (response.status === 200 || response.status === 201) {
                return response.json()
            } else {
                throw new Error(response.status)
            }
        })
        .then(data => {
            alert('Данные сохранены успешно')
            form.reset()
        })
        .catch(error => {
            alert('Ошибка' + error.message)
        })
})