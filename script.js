// createElement - жаны элемент ачат
// append - элементи ылдый жагына чыгарыа берет
// prepend - башына чыгарып берет

// let h2_html = document.createElement('h2')
// h2_html.innerText = 'Hello world'
// document.body.append(h2_html)

// let html_div = document.createElement('div')
// html_div.className = 'Block'
// document.body.append(html_div)

// let html_img = document.createElement('img')
// html_img.src='./image.png'
// html_img.className = 'block_img'
// html_div.append(html_img)

// let html_h1 = document.createElement('h1')
// html_h1.innerText = 'HEADPHONE'
// html_div.append(html_h1)

// let html_h2 = document.createElement('h2')
// html_h2.className = 'price'
// html_h2.innerHTML = '$29.99'
// html_div.append(html_h2)

// document.body.append(html_div)

// let html_div = document.createElement('div')
// html_div.className = 'block'
// document.body.append(html_div)

// let html_div2 = document.createElement('div2')
// html_div2.className = 'block2'
// html_div.prepend(html_div2)

// let html_img = document.createElement('img')
// html_img.src='https://i.pinimg.com/736x/6c/dd/90/6cdd9073fa36285557f763f630be05b2.jpg'
// html_div2.append(html_img)

// let html_h1 = document.createElement('h1')
// html_h1 = 'Hayley Phillips'
// html_div.append(html_h1)

// let html_p = document.createElement('p')
// html_p = 'Graphic Designer'
// html_div.append(html_p)

// let html_btn = document.createElement('button')
// html_btn.className = 'btn'
// html_div.append(html_btn)

let html_div = document.createElement('div')
html_div.className = 'block'
document.body.append(html_div)

let html_div2 = document.createElement('div')
html_div2.className = 'block2'
html_div.prepend(html_div2)

let html_img = document.createElement('img')
html_img.src = 'https://i.pinimg.com/736x/6c/dd/90/6cdd9073fa36285557f763f630be05b2.jpg'
html_div2.append(html_img)

let html_h1 = document.createElement('h1')
html_h1.textContent = 'Hayley Phillips'
html_div.append(html_h1)

let html_p = document.createElement('p')
html_p.textContent = 'Graphic Designer'
html_div.append(html_p)

let html_btn = document.createElement('button')
html_btn.className = 'btn'
html_btn.textContent = 'Follow'
html_div.append(html_btn)

