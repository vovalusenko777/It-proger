 $(document).ready(function() {
    let article_1 = {
      'foto': 'https://itproger.com/img/news/1517501131.jpg',
      'title': 'Устаревшие языки, которые уже не стоит изучать',
      'intro': 'Есть много ЯП, которые уже отжили свое, но их все равно продолжают изучать. В этой статье мы расскажем про 5 языков, которые уже точно не стоит изучать, хотя многие до сих пор делают это.'
     };
     let article_2 = {
         'foto': 'https://itproger.com/img/news/x1520152698.jpg.pagespeed.ic.SqXOFXKVAo.webp',
         'title': 'Зачем нужен язык программирования Rust?',
         'intro':'Rust набирает популярность, но при этом многие до сих пор не понимают его ценности и функций. Мы расскажем про основные преимущества языка программирования Rust.',
     };
      let article_3 = {
         'foto': 'https://itproger.com/img/news/x1518258565.jpg.pagespeed.ic.o6PCzozzhZ.webp',
         'title': 'Что выбрать C++ или C#? С чего лучше начать?',
         'intro':'Между собой оба языка очень похожи, при отсутствии опыта разобраться в различиях очень сложно. Статья поможет расставить всё по своим местам.',
     };
      let article_4 = {
         'foto': 'https://itproger.com/img/tasks/x1516438067.jpg.pagespeed.ic.qLTB5EUt36.webp',
         'title': '3 логические задачи для настоящего программиста',
         'intro':'Компании любят проверять молодых специалистов на различные логические задачи. Мы подобрали три интересных задачи, которые заставят вас задуматься.',
     };
      let article_5 = {
         'foto': 'https://itproger.com/img/news/x1517495970.jpg.pagespeed.ic.ltFgAcFw5N.webp',
         'title': 'Как создать свою криптовалюту?',
         'intro':'Создание собственной криптовалюты это сложная задача, на которую уйдет не мало сил и времени. Мы расскажем вам общий алгоритм ',
     };
      let article_6 = {
         'foto': 'https://itproger.com/img/news/x1516439711.jpg.pagespeed.ic.m_u0-0VP6u.webp',
         'title': 'ТОП 10: Подборка хобби для программиста',
         'intro':'Мы подобрали 10 хороших хобби, чтобы можно было с удовольствием провести время вне работы, а также улучшить логические и креативные способности мозга.',
     };
      let article_7 = {
         'foto': 'https://itproger.com/img/news/x1516890380.jpg.pagespeed.ic.Qjkt_qrr63.webp',
         'title': 'СЕО-продвижение – верный способ улучшить свой бизнес',
         'intro':'Продвижение сайта это сложная работа, требующая вложений как денег, так и времени. Мы расскажем про верные способы СЕО-продвижения, позволяющие раскрутить сайт!',
     };
     let article_8 = {
         'foto': 'https://itproger.com/img/news/1516366532.jpg',
         'title': '10 самых популярных сайтов написанных на Django',
         'intro': 'Django набирает популярность и многие крупные компании используют его для создания веб проектов. Мы подобрали 10 популярных сайтов, написанных на Django.'
     };

    let articles = [article_1, article_2, article_3, article_4, article_5, article_6, article_7, article_8];
    let articlesPerPage = 4;
    let currentIndex = 0;

    function showNextArticles() {
      let endIndex = currentIndex + articlesPerPage;
      let articlesToShow = articles.slice(currentIndex, endIndex);

        articlesToShow.forEach(function (article, index) {
        let articleHtml = `
          <div class="news-item" >
            <img src="${article.foto}" >
            <div class="news-item__wrapper">
            <h3 class="news-title">${article.title}</h3>
            <p class="news-text">${article.intro}</p>
            <a class="news-link">Читать далее</a>
          </div>
          </div>
        `;
        $('#news-list').append(articleHtml);
      });

      currentIndex += articlesPerPage;

      if (currentIndex >= articles.length) {
        $('#loadMoreButton').hide();
      }
    }

     $('#loadMoreButton').on('click', function () {
            showNextArticles();
    });
 });

 
 function openSearch() {
  $("#search").css("display", "block");
  $("#search").addClass("actives");
}

function closeSearch() {
  $("#search").css("display", "none")
}

$('#search__input').on('keyup',function(){
  var $this = $(this),
      val = $this.val();
  
  if(val.length >= 1){
    $('#search__inner').addClass('search__btn-delete');
  }else {
    $('#search__inner').removeClass('search__btn-delete');
  }
});