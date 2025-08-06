const dogs = [
    {
        name: '比熊',
        fur: '长毛',
        size: '小型犬',
        price: 1200,
        img: '比熊.jpg',
        desc: '感觉像会插队的邪恶老太',
        like: 0
    },
    {
        name: '吉娃娃',
        fur: '短毛',
        size: '小型犬',
        price: 1500,
        img: '吉娃娃.jpg',
        desc: '爱上小吉是我的宿命',
        like: 0
    },
    {
        name: '短毛吉娃娃',
        fur: '短毛',
        size: '小型犬',
        price: 1100,
        img: '短毛吉娃娃.jpg',
        desc: '肥胖的小吉，鲜美的QQ肠',
        like: 0
    },
    {
        name: '刚毛猎狐梗',
        fur: '短毛',
        size: '中型犬',
        price: 1800,
        img: '刚毛猎狐梗.jpg',
        desc: '丁丁都去历险了，狗也得去',
        like: 0
    },
    {
        name: '腊肠',
        fur: '短毛',
        size: '小型犬',
        price: 900,
        img: '腊肠.jpg',
        desc: '面包在爬行，热狗在思考',
        like: 0
    },
    {
        name: '马尔泰',
        fur: '长毛',
        size: '小型犬',
        price: 1700,
        img: '马尔泰.jpg',
        desc: '马尔代夫和泰国的孩子',
        like: 0
    },
    {
        name: '喜乐蒂',
        fur: '长毛',
        size: '中型犬',
        price: 2000,
        img: '喜乐蒂.jpg',
        desc: '聪明忠诚，外形优雅。',
        like: 0
    },
    {
        name: '博美',
        fur: '长毛',
        size: '小型犬',
        price: 1300,
        img: '博美.jpg',
        desc: '太蓬松，风一吹就散了',
        like: 0
    }
];

function renderDogs(list) {
    const dogsList = document.getElementById('dogsList');
    dogsList.innerHTML = '';
    if (list.length === 0) {
        dogsList.innerHTML = '<p style="text-align:center;color:#888;">没有符合条件的狗狗~</p>';
        return;
    }
    list.forEach((dog, idx) => {
        const card = document.createElement('div');
        card.className = 'dog-card';
        card.innerHTML = `
            <img src="${dog.img}" alt="${dog.name}">
            <h3>${dog.name}</h3>
            <p>${dog.desc}</p>
            <p>毛发：${dog.fur} | 体型：${dog.size}</p>
            <p>价格：<span style="color:#3aafa9;font-weight:bold;">￥${dog.price}</span></p>
            <button class="like-btn" data-idx="${dogs.indexOf(dog)}">👍 点赞 <span>${dog.like}</span></button>
        `;
        dogsList.appendChild(card);
    });
    // 绑定点赞事件
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.onclick = function() {
            const idx = this.getAttribute('data-idx');
            dogs[idx].like++;
            this.querySelector('span').textContent = dogs[idx].like;
            this.classList.add('liked');
            this.disabled = true;
        };
    });
}

function filterDogs(e) {
    e.preventDefault();
    const fur = document.getElementById('fur').value;
    const size = document.getElementById('size').value;
    const price = document.getElementById('price').value;
    let filtered = dogs;
    if (fur) filtered = filtered.filter(d => d.fur === fur);
    if (size) filtered = filtered.filter(d => d.size === size);
    if (price) {
        const [min, max] = price.split('-').map(Number);
        filtered = filtered.filter(d => d.price >= min && d.price <= max);
    }
    renderDogs(filtered);
}

document.getElementById('filterForm').addEventListener('submit', filterDogs);
window.onload = () => renderDogs(dogs);