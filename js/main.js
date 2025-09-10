// 导航栏功能
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 关闭移动端菜单当点击菜单项
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// 轮播图功能
class Carousel {
    constructor() {
        this.container = document.getElementById('carouselContainer');
        this.slides = document.querySelectorAll('.carousel-slide');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.indicatorsContainer = document.getElementById('carouselIndicators');
        this.currentIndex = 0;
        this.interval = null;
        
        this.init();
    }
    
    init() {
        // 创建指示器
        this.createIndicators();
        
        // 绑定事件
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // 启动自动轮播
        this.startAutoPlay();
        
        // 鼠标悬停时暂停轮播
        this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.container.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    createIndicators() {
        this.slides.forEach((_, index) => {
            const indicator = document.createElement('div');
            indicator.className = 'indicator';
            if (index === this.currentIndex) {
                indicator.classList.add('active');
            }
            indicator.addEventListener('click', () => this.goToSlide(index));
            this.indicatorsContainer.appendChild(indicator);
        });
    }
    
    updateIndicators() {
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentIndex);
        });
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.updateSlide();
    }
    
    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.updateSlide();
    }
    
    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.updateSlide();
    }
    
    updateSlide() {
        const translateX = -this.currentIndex * 100;
        this.container.style.transform = `translateX(${translateX}%)`;
        this.updateIndicators();
    }
    
    startAutoPlay() {
        this.stopAutoPlay();
        this.interval = setInterval(() => this.nextSlide(), 5000);
    }
    
    stopAutoPlay() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
}

// 模态框功能
class ModalManager {
    constructor() {
        this.loginModal = document.getElementById('loginModal');
        this.registerModal = document.getElementById('registerModal');
        this.loginBtn = document.getElementById('loginBtn');
        this.registerBtn = document.getElementById('registerBtn');
        this.closeButtons = document.querySelectorAll('.close');
        
        this.init();
    }
    
    init() {
        // 绑定打开模态框事件
        this.loginBtn.addEventListener('click', () => this.openModal(this.loginModal));
        this.registerBtn.addEventListener('click', () => this.openModal(this.registerModal));
        
        // 绑定关闭模态框事件
        this.closeButtons.forEach(button => {
            button.addEventListener('click', () => this.closeModal(button.closest('.modal')));
        });
        
        // 点击模态框外部关闭
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target);
            }
        });
        
        // 绑定表单提交事件
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegister(e));
    }
    
    openModal(modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    closeModal(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        this.resetForms();
    }
    
    resetForms() {
        document.querySelectorAll('form').forEach(form => form.reset());
        document.querySelectorAll('.error-message').forEach(el => el.remove());
    }
    
    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (this.validateLoginForm(email, password)) {
            // 模拟登录成功
            this.showSuccess('登录成功！');
            setTimeout(() => {
                this.closeModal(this.loginModal);
            }, 2000);
        }
    }
    
    handleRegister(e) {
        e.preventDefault();
        
        const username = document.getElementById('registerUsername').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (this.validateRegisterForm(username, email, password, confirmPassword)) {
            // 模拟注册成功
            this.showSuccess('注册成功！');
            setTimeout(() => {
                this.closeModal(this.registerModal);
            }, 2000);
        }
    }
    
    validateLoginForm(email, password) {
        let isValid = true;
        
        // 清除之前的错误信息
        this.clearErrors('loginForm');
        
        if (!email) {
            this.showError('loginEmail', '邮箱不能为空');
            isValid = false;
        } else if (!this.isValidEmail(email)) {
            this.showError('loginEmail', '请输入有效的邮箱地址');
            isValid = false;
        }
        
        if (!password) {
            this.showError('loginPassword', '密码不能为空');
            isValid = false;
        } else if (password.length < 6) {
            this.showError('loginPassword', '密码长度不能少于6位');
            isValid = false;
        }
        
        return isValid;
    }
    
    validateRegisterForm(username, email, password, confirmPassword) {
        let isValid = true;
        
        // 清除之前的错误信息
        this.clearErrors('registerForm');
        
        if (!username) {
            this.showError('registerUsername', '用户名不能为空');
            isValid = false;
        } else if (username.length < 3) {
            this.showError('registerUsername', '用户名长度不能少于3位');
            isValid = false;
        }
        
        if (!email) {
            this.showError('registerEmail', '邮箱不能为空');
            isValid = false;
        } else if (!this.isValidEmail(email)) {
            this.showError('registerEmail', '请输入有效的邮箱地址');
            isValid = false;
        }
        
        if (!password) {
            this.showError('registerPassword', '密码不能为空');
            isValid = false;
        } else if (password.length < 6) {
            this.showError('registerPassword', '密码长度不能少于6位');
            isValid = false;
        }
        
        if (password !== confirmPassword) {
            this.showError('confirmPassword', '两次输入的密码不一致');
            isValid = false;
        }
        
        return isValid;
    }
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#ff6b6b';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '0.5rem';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#ff6b6b';
    }
    
    clearErrors(formId) {
        const form = document.getElementById(formId);
        form.querySelectorAll('.error-message').forEach(el => el.remove());
        form.querySelectorAll('input').forEach(input => {
            input.style.borderColor = '#ddd';
        });
    }
    
    showSuccess(message) {
        // 创建成功提示
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.color = '#28a745';
        successDiv.style.textAlign = 'center';
        successDiv.style.marginTop = '1rem';
        successDiv.style.fontWeight = 'bold';
        successDiv.textContent = message;
        
        // 插入到表单中
        const form = document.activeElement.closest('form');
        form.appendChild(successDiv);
        
        // 3秒后移除
        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 初始化轮播图
    const carousel = new Carousel();
    
    // 初始化模态框管理器
    const modalManager = new ModalManager();
    
    console.log('企业官网初始化完成');
});

// 添加键盘支持
document.addEventListener('keydown', (e) => {
    const activeModal = document.querySelector('.modal[style="display: block;"]');
    
    if (activeModal) {
        if (e.key === 'Escape') {
            activeModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
});