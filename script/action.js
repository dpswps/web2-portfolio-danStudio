// action.js — DANS STUDIO

$(document).ready(function () {

  // =============================================
  // Hero Text Animation 최초 실행
  // =============================================
  setTimeout(function () {
    $('.hero').addClass('on');
  }, 100);

  // =============================================
  // Hero Swiper — 영상 오토플레이 슬라이더
  // =============================================
  const hasHeroSwiper = document.querySelector('.hero-swiper') && typeof Swiper !== 'undefined';
  let heroSwiper = null;

  if (hasHeroSwiper) {
    heroSwiper = new Swiper('.hero-swiper', {
    loop: true,

    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },

    speed: 800,

    effect: 'fade',

    fadeEffect: {
      crossFade: true,
    },

    on: {
      init: function () {
        const firstVideo = document.querySelector('.swiper-slide-active .hero__video');

        if (firstVideo) {
          firstVideo.play().catch(() => {});
        }
      },

      slideChange: function () {
        const realIdx = this.realIndex;

        // 모든 영상 일시정지
        document.querySelectorAll('.hero__video').forEach(function (video) {
          video.pause();
        });

        // 현재 슬라이드 영상 재생
        const activeSlide = this.slides[this.activeIndex];
        const activeVideo = activeSlide ? activeSlide.querySelector('.hero__video') : null;

        if (activeVideo) {
          activeVideo.currentTime = 0;
          activeVideo.play().catch(() => {});
        }

        // 플로팅 dot active 업데이트
        updateDots(realIdx);

        // 텍스트 애니메이션 다시 실행
        $('.hero').removeClass('on');

        setTimeout(function () {
          $('.hero').addClass('on');
        }, 50);
      },
    },
    });
  }

  // =============================================
  // 플로팅 dot active 함수
  // =============================================
  function updateDots(realIdx) {
    $('.hero__dot').removeClass('hero__dot--active');
    $('.hero__dot[data-index="' + realIdx + '"]').addClass('hero__dot--active');
  }

  // =============================================
  // 플로팅 dot 클릭 → 슬라이드 이동
  // =============================================
  $('.hero__dot').on('click', function () {
    if (!heroSwiper) return;

    const idx = parseInt($(this).data('index'), 10);
    heroSwiper.slideToLoop(idx);
  });

  // =============================================
  // 헤더 스크롤 효과
  // =============================================
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 10) {
      $('.header').css('box-shadow', '0 2px 12px rgba(0,0,0,.08)');
    } else {
      $('.header').css('box-shadow', 'none');
    }
  });

});
