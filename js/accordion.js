const btns = document.querySelectorAll('.feature__link')
const lists = document.querySelectorAll('.feature-sub')

// btns.forEach((btnItem, index) => {
//     btnItem.addEventListener('click', () => {
//         btns.forEach((btnItem) => {
//             btnItem.classList.remove('feature__link_active')
//         })

//         btnItem.classList.add('feature__link_active')

//         lists.forEach((listItem) => {
//             listItem.classList.add('hidden')
//         })

//         lists[index].classList.remove('hidden')
//     })
// }) 

btns.forEach((btnItem, index) => {
    btnItem.addEventListener('click', () => {
        const isActive = btnItem.classList.contains('feature__link_active')


        btns.forEach((btn) => btn.classList.remove('feature__link_active'))
        lists.forEach((list) => list.classList.add('hidden'))


        if (!isActive) {
            btnItem.classList.toggle('feature__link_active')
            lists[index].classList.toggle('hidden')
        }
    });
});
