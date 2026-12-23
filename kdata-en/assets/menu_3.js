$(document).ready(function(){
	menuCommon();
	
	var $window = $(window); 
	
	$window.on('resize', function(){
		 windowsize = $window.width();			 

		if (windowsize <= 1024) {			
			
			$('ul.menulist p.dep01').removeClass('on');
			$('ul.menulist ul.dep02 > li').removeClass('on');
			$('ul.menulist ul.dep02').hide();
			$('ul.menulist ul.dep03').hide();

			$('ul.menulist p.dep01 > a').attr("tabindex", 0);

		   $('ul.menulist p.dep01 > a').off().on('click', function() {	

				var dep02 = $(this).parent('p').next('ul.dep02');
				$('ul.menulist ul.dep02').slideUp();
				$('ul.menulist p.dep01').removeClass('on');

				if(dep02.is(":visible")){
					$(this).parent('p').removeClass('on');
					dep02.slideUp();		
				}else{
					$(this).parent('p').addClass("on");
					dep02.slideDown();
				}
			});				

			$('ul.menulist ul.dep02 > li:has(ol)').children('p').children('a').addClass("more"); //하위메뉴 있을때 + 표시

			//3뎁스 조작
			$('ul.menulist ul.dep02 > li > p > a.more').attr("onclick", "return false;");
			$('ul.menulist ul.dep02 > li > p > a.more').off().on("click",function() {
				var depth = $(this).parent('p').parent('li');

				if(depth.hasClass("on")){
					depth.removeClass("on");
					depth.children('ul.dep03').slideUp();
				}else{
					$('ul.menulist ul.dep02 > li').removeClass("on");
					depth.addClass("on");
					$('ul.menulist ul.dep03').slideUp();
					depth.children('ul.dep03').slideDown();
				}
			});

	   } else {
		   $('ul.menulist  p.dep01 > a').off();
		    $('ul.menulist  p.dep01 > a').attr("tabindex", -1);
			$('ul.menulist > li > ul.dep02').show();
			$('ul.menulist > li > ul.dep02 ul.dep03').show();			
			$('ul.menulist ul.dep02 > li > p > a.more').attr("onclick", "");

	   }
	}).resize();
});

$(window).resize(function(){
	menuCommon();
});




function menuCommon(){
	
	var wh = $(window).height() - 100;
	$('.menulist').css({'height':(wh) + 'px'});
	
	$('.ham button').click(function(){
		$('html').addClass("lock")
		$('#open_full_menu').css({"display":"table"});
	});

	$('#open_full_menu button').click(function(){
		$('html').removeClass("lock")
		$('#open_full_menu').css({"display":"none"});
	});

};
