document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const nav = header?.querySelector('nav');

    if (!header || !nav) return;

    if (!nav.id) {
        nav.id = 'primary-nav';
    }

    // 1. 햄버거 버튼 동적 생성 및 헤더 연결
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'gnb-toggle';
    toggleBtn.setAttribute('aria-label', '메뉴 열기');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', nav.id);
    toggleBtn.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';

    header.appendChild(toggleBtn);

    // 2. 열기 / 닫기 / 토글 함수
    const openMenu = () => {
        nav.classList.add('is-open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.setAttribute('aria-label', '메뉴 닫기');
    };

    const closeMenu = (restoreFocus = false) => {
        if (!nav.classList.contains('is-open')) return;
        nav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', '메뉴 열기');
        if (restoreFocus) {
            toggleBtn.focus();
        }
    };

    // 3. 버튼 클릭 토글
    toggleBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = nav.classList.contains('is-open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // 4. 메뉴 링크 클릭 시 패널 닫기
    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            closeMenu();
        }
    });

    // 5. 패널 및 버튼 바깥 영역 클릭 시 닫기
    document.addEventListener('click', (event) => {
        if (!nav.classList.contains('is-open')) return;
        if (!nav.contains(event.target) && !toggleBtn.contains(event.target)) {
            closeMenu();
        }
    });

    // 6. ESC 키 입력 시 닫기 (포커스 버튼으로 복귀)
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu(true);
        }
    });

    // 7. 태블릿 이상(768px~)으로 화면 확장 시 열린 상태 자동 정리
    const tabletQuery = window.matchMedia('(min-width: 768px)');
    tabletQuery.addEventListener('change', (event) => {
        if (event.matches) {
            closeMenu();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
  const heroSection = document.querySelector('#home');
  if (!heroSection) return;

  const slides = heroSection.querySelectorAll('ul > li');
  const dots = heroSection.querySelectorAll('ol button');
  if (!slides.length || slides.length !== dots.length) return;

  const SLIDE_INTERVAL = 4000; // 자동 전환 간격 (4초)
  let currentIndex = 0;
  let autoTimer = null;
  let isHovered = false;

  const showSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isActive = i === currentIndex;
      slide.classList.toggle('active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });

    dots.forEach((dot, i) => {
      dot.setAttribute('aria-pressed', String(i === currentIndex));
    });
  };

  const stopAutoSlide = () => {
    if (autoTimer !== null) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  const startAutoSlide = () => {
    stopAutoSlide();
    if (isHovered) return;

    autoTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, SLIDE_INTERVAL);
  };

  // 하단 점 버튼 클릭 시 해당 슬라이드로 전환 + 타이머 초기화
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startAutoSlide();
    });
  });

  // 마우스를 올리면 자동 넘김 일시 정지, 벗어나면 다시 시작 (터치 오작동 방지)
  heroSection.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') {
      isHovered = true;
      stopAutoSlide();
    }
  });

  heroSection.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') {
      isHovered = false;
      startAutoSlide();
    }
  });

  // 브라우저 탭 전환 시 타이머 꼬임 방지
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoSlide();
    } else {
      startAutoSlide();
    }
  });

  // 초기 상태 동기화 및 자동 슬라이드 시작
  showSlide(0);
  startAutoSlide();
});

document.addEventListener('DOMContentLoaded', () => {
    const testimonialsSection = document.querySelector('#testimonials');
    if (!testimonialsSection) return;

    const figure = testimonialsSection.querySelector('figure');
    const quoteEl = figure?.querySelector('blockquote p');
    const nameEl = figure?.querySelector('figcaption strong');
    const roleEl = figure?.querySelector('figcaption span');
    const arrowButtons = Array.from(testimonialsSection.children).filter(
        (el) => el.tagName === 'BUTTON'
    );
    const prevBtn = arrowButtons[0];
    const nextBtn = arrowButtons[1];
    const profileButtons = testimonialsSection.querySelectorAll('ul button');

    if (!figure || !quoteEl || !nameEl || !roleEl || !prevBtn || !nextBtn || !profileButtons.length) {
        return;
    }

    // 5명분 후기 데이터 (초기 활성 상태인 3번째: JANE GALADRIEL 유지)
    const testimonialsData = [
        {
            quote:
                'Working with tajam completely elevated our digital presence from day one. Their team listened carefully to our product vision, challenged our assumptions in the best way, and delivered a cohesive interface that doubled user engagement within weeks. Every milestone felt seamless, thoughtful, and deeply collaborative from initial wireframes to final launch.',
            name: 'MICHAEL CARTER',
            role: 'PRODUCT DIRECTOR, LUMINA',
        },
        {
            quote:
                'Few creative agencies balance bold visual storytelling with practical usability as effortlessly as tajam. From brand identity guidelines to responsive front-end execution, their attention to typography, spacing, and subtle motion made our new platform stand out immediately. Our clients noticed the difference the very moment the site went live.',
            name: 'SOPHIA LIN',
            role: 'CREATIVE LEAD, VERVE STUDIO',
        },
        {
            quote:
                "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt auctor a ornare odio. Sed non mauris vitae erat consequat auctor eu in elit.",
            name: 'JANE GALADRIEL',
            role: 'CEO TENGKUREP',
        },
        {
            quote:
                'We approached tajam on a tight timeline to rebuild our flagship web application, and they exceeded every expectation. Their engineers and designers worked as one unit, turning complex workflows into an intuitive experience across desktop and mobile. Reliable communication and clean code made them an invaluable long-term creative partner.',
            name: 'DAVID KIM',
            role: 'FOUNDER, NOVA LABS',
        },
        {
            quote:
                'Every detail of our rebrand felt intentional and refined thanks to the team at tajam. They took the time to understand our audience and translated our core values into a timeless digital identity. Since launching the updated campaign, brand recall and inbound inquiries have grown steadily month after month.',
            name: 'ELENA ROSTOVA',
            role: 'MARKETING VP, AURA CO.',
        },
    ];

    const total = Math.min(testimonialsData.length, profileButtons.length);

    // HTML에서 aria-pressed="true"로 지정된 3번째 버튼(인덱스 2)을 시작 위치로 자동 인식
    let currentIndex = Array.from(profileButtons).findIndex(
        (btn) => btn.getAttribute('aria-pressed') === 'true'
    );
    if (currentIndex < 0 || currentIndex >= total) {
        currentIndex = 0;
    }

    let fadeTimer = null;

    // 접근성 라벨 및 이미지 alt를 5명 데이터와 동기화
    figure.setAttribute('aria-live', 'polite');
    profileButtons.forEach((btn, i) => {
        const item = testimonialsData[i];
        if (!item) return;
        btn.setAttribute('aria-label', `${item.name} 후기 보기`);
        const img = btn.querySelector('img');
        if (img) {
            img.setAttribute('alt', `${item.name} 프로필 사진`);
        }
    });

    const updateActiveButton = (activeIndex) => {
        profileButtons.forEach((btn, i) => {
            btn.setAttribute('aria-pressed', String(i === activeIndex));
        });
    };

    const changeTestimonial = (nextIndex) => {
        const targetIndex = (nextIndex + total) % total;
        if (targetIndex === currentIndex) return;

        currentIndex = targetIndex;
        updateActiveButton(currentIndex);

        // 연속 클릭 시 이전 타이머 취소해 전환 꼬임 방지
        if (fadeTimer !== null) {
            clearTimeout(fadeTimer);
        }

        figure.classList.add('is-changing');

        fadeTimer = setTimeout(() => {
            const { quote, name, role } = testimonialsData[currentIndex];
            quoteEl.textContent = quote;
            nameEl.textContent = name;
            roleEl.textContent = role;

            figure.classList.remove('is-changing');
            fadeTimer = null;
        }, 250);
    };

    // 5개 프로필 버튼 클릭 전환
    profileButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            changeTestimonial(index);
        });
    });

    // 좌/우 화살표 순환 이동 (첫 번째 ↔ 마지막 번째 자연스럽게 순환)
    prevBtn.addEventListener('click', () => {
        changeTestimonial(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        changeTestimonial(currentIndex + 1);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('#contact form');
    if (!contactForm) return;

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    let statusEl = contactForm.querySelector('.form-status');

    if (!statusEl) {
        statusEl = document.createElement('p');
        statusEl.className = 'form-status';
        statusEl.setAttribute('role', 'status');
        statusEl.setAttribute('aria-live', 'polite');
        contactForm.appendChild(statusEl);
    }

    const defaultBtnText = submitBtn ? submitBtn.textContent : 'SUBMIT';

    const clearStatus = () => {
        statusEl.textContent = '';
        statusEl.classList.remove('is-success', 'is-error');
    };

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        clearStatus();

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'SENDING...';
        }

        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method || 'POST',
                body: new FormData(contactForm),
                headers: {
                    Accept: 'application/json',
                },
            });

            if (response.ok) {
                contactForm.reset();
                statusEl.textContent = '메시지가 성공적으로 전송되었습니다. 빠른 시일 내에 답변드리겠습니다.';
                statusEl.classList.add('is-success');
            } else {
                const data = await response.json().catch(() => null);
                const errorMsg =
                    data?.errors?.map((err) => err.message).join(', ') ||
                    '전송 중 문제가 발생했습니다. 입력 내용을 확인한 뒤 다시 시도해 주세요.';
                statusEl.textContent = errorMsg;
                statusEl.classList.add('is-error');
            }
        } catch (error) {
            statusEl.textContent = '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
            statusEl.classList.add('is-error');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = defaultBtnText;
            }
        }
    });
});