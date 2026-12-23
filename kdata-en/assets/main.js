$(function(){
	var mainSilder = $('.main_silder');
	var bookSlick = $('.book_slick');
	var banSlick = $('.ban_slick');
	var relSlick = $('.rel_slick');
	var slideCount = $('.slideCount');
	
	//메인 슬라이드
	mainSilder.slick({
		slideToShow: 1,
		infinite: true,
		arrows: true,
		dots:true,
		autoplay:true,
		autoplaySpeed: 3000,
	});

	$('.visual .play').on('click', function() {
		$('.visual .play').hide();
		$('.visual .pause').show();
		$('.main_silder').slick('slickPlay')
	});	

	$('.visual .pause').on('click', function() {
		$('.visual .pause').hide();
		$('.visual .play').show();
		$('.main_silder').slick('slickPause')
	});

	//정보마당
	bookSlick.slick({
		slidesToShow:4,
		slidesToScroll: 1,
		infinite: true,
		arrows: true,
		responsive: [ // 반응형 웹 구현 옵션
				{ 
					breakpoint: 1200,
					settings: {	
						slidesToShow:3
					} 
				},
				{ 
					breakpoint: 960,
					settings: {	
						slidesToShow:2
					} 
				},
				{ 
					breakpoint: 640,
					settings: {	
						slidesToShow:2,						
						arrows: false,
						infinite: false,
					} 
				}
			]
	});
	
	//팝업존
	banSlick.on('init reInit afterChange', function (event, slick, currentSlide, nextSlide) {
	  var i = (currentSlide ? currentSlide : 0) + 1;
	  $('.banner').find('.slideCount').html('<span class="slideCountItem">' +i + '</span> ' + '/ ' + ' <span class="slideCountAll">' + slick.slideCount + '</span>');
	});

	banSlick.slick({
		slideToShow: 1,
		infinite: true,
		arrows: true,		
		autoplay: true,
		autoplaySpeed: 3000,
		arrow:true,
	});

	$('.banner .pause').on('click', function() {
		$('.banner .pause').hide();
		$('.banner .play').show();
		$('.ban_slick').slick('slickPause')
	});

	$('.banner .play').on('click', function() {
		$('.banner .play').hide();
		$('.banner .pause').show();
		$('.ban_slick').slick('slickPlay')
	});

	//유관기관
	relSlick.slick({
		slidesToShow:5,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		infinite: true,
		draggable:false,
		autoplay: true,
		autoplaySpeed: 3000,
		responsive: [ // 반응형 웹 구현 옵션
			{ breakpoint: 1300, settings: { slidesToShow:4 } },
			{ breakpoint: 960, settings: { slidesToShow:3 } },
			{ breakpoint: 640, settings: { slidesToShow:2 } }
		]
	});

	$('.main_rel .play').on('click', function() {
		$('.main_rel .play').hide();
		$('.main_rel .pause').show();
		$('.rel_slick').slick('slickPlay')
	});	

	$('.main_rel .pause').on('click', function() {
		$('.main_rel .pause').hide();
		$('.main_rel .play').show();
		$('.rel_slick').slick('slickPause')
	});

});	

$(document).ready(function(){
	//사업안내 퀵메뉴
	//initSwiper();
	var ww = $(window).width();

	var swiper = new Swiper('#main-quick', {
		direction: 'horizontal',
		slidesPerView: 6,
		spaceBetween: '20',
		loop: false,
		autoplay: false,
		breakpoints:{
			1300 : {
				slidesPerView: 5,
				spaceBetween: '20',
			},
			960 : {
				slidesPerView: 4.1,
				spaceBetween: '15',
			},
			640: {
				slidesPerView: 2.1,
				spaceBetween: '15',
			},
		},
		// 스크롤바 설정하기
		scrollbar: {
			el: '.swiper-scrollbar',
			draggable: true,
		},

	});


	$('ul.quick_menu > li').focus(function(){
		$(this).children('p').addClass('on');
	});

	$('ul.quick_menu > li p > a').blur(function(){
		$(this).parent('p').removeClass('on');
	});

	$('ul.quick_menu > li').mouseover(function(){
		var quick = $(this).children('p');

		quick.addClass('on');

		if(quick.hasClass('on')){
			return true;
		} else {
			$('ul.quick_menu > li').removeClass('on');
			$(this).addClass('on');	
		}
	});

	$('ul.quick_menu > li').mouseleave(function(){
		$(this).children('p').removeClass('on');
	});

});
