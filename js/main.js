$(function(){
//	点击picList某张图片
	$("#picList img").click(function(){
//		获取当前点击的图片下标
		var index = $(this).index();
		for(var i = 0;i<5;i++){
//			拼接图片路径
			var url = "img/show/"+index+"/"+(i+1)+".jpg";
//			attr("src",url)替换img的src路径为url
			$("#showImage img").eq(i).attr("src",url);
		}
//		点击瞬间,遮光板淡出显示
		$("#pan").fadeIn(600);
//		点击瞬间,详情图片淡出显示
		$("#show").fadeIn(600);
	});
	
//	点击遮光板,详情消失
	$("#pan").click(function(){
		$(this).fadeOut(600);
		$("#show").fadeOut(600);
	});
	
//	点击上一张
	$("#prev").click(function(){
//		第一张图片移动
		$("#showImage img:first").animate({"left":"-650px"},500,function(){
			$(this).animate({"left":"0"},500);
//			在showImage前面插入这张图片
			$("#showImage").append($(this));
		});
//		showImage配合移动到60%再移动回50%
		$("#showImage").animate({ "left": "60%" }, 500);
		$("#showImage").animate({ "left": "50%" }, 500);
	});
	
//	点击下一张
	$("#next").click(function(){
//		最后一张图片移动
		$("#showImage img:last").animate({"left":"650px"},500,function(){
			$(this).animate({"left":"0"},500);
//			在showImage后面插入这张图片
			$("#showImage").prepend($(this));
		});
//		showImage配合移动到40%再移动回50%
		$("#showImage").animate({ "left": "40%" }, 500);
		$("#showImage").animate({ "left": "50%" }, 500);
	})
})