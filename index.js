$(() => {
  const $page = $('#all-contents');

  const $tweetsDiv = $('<div class="tweets"></div>');

  $page.append($tweetsDiv);

  // let currentTweets = 0;

  let refreshTweets = () => {
    if ($tweetsDiv.hasClass("pause")) {
      return
    }

    // for(let i = streams.home.length - 1; i >= 0; i--) {
    //       const $tweet = $('<div class="tweet"></div>');
    //       const $user = $(`<span class="username">@${streams.home[i].user}: </span>`)
    //       const $message = $(`<span>${streams.home[i].message}:</span>`)
    //      const timestamp = `Posted ${moment().format("dddd, MMMM Do YYYY, h:mm:ss a")}`;
    //      const createdAt = `${moment(streams.home[i].created_at).fromNow()}`

    //      $tweet.append($user);
    //      $tweet.append($message);
    //      $tweet.append(`<p class="timestamp"> ${timestamp} </p>`)
    //      $tweet.append(`<p class="time-since-posted"> ${createdAt} </p>`)

    //      $tweets.unshift($tweet);
    // }

    const $tweets = streams.home.map((tweet) => {
      const $tweet = $('<div class="tweet"></div>');
      const $user = $(`<span class="username">@${tweet.user}: </span>`)
      const $message = $(`<span>${tweet.message}:</span>`)
      const timestamp = `Posted ${moment().format("dddd, MMMM Do YYYY, h:mm:ss a")}`;
      const createdAt = `${moment(tweet.created_at).fromNow()}`

      $tweet.append($user);
      $tweet.append($message);
      $tweet.append(`<p class="timestamp"> ${timestamp} </p>`)
      $tweet.append(`<p class="time-since-posted"> ${createdAt} </p>`)
      return $tweet;
    });

    $tweetsDiv.empty();
    $tweetsDiv.append($tweets.reverse());
  }

  let $homeButton = $(`<button> Return to Home </button>`).click(() => {
    $tweetsDiv.removeClass("pause");
    $homeButton.hide();
    refreshTweets();
    $tweetsDiv.children().show()
    enableClickFunctionality();
  }).hide();

  $page.prepend($homeButton);

  let enableClickFunctionality = () => {
    $('.username').click((e) => {
      let usersName = $(e.target).text();

      $tweetsDiv.children().get().forEach((e2) => {
        if (!($(e2).children()[0].innerText === `${usersName}`)) {
          $(e2).hide()
        }
      })
      $tweetsDiv.addClass("pause")
      $homeButton.show();
    })
  };

  refreshTweets();
  enableClickFunctionality();

  setInterval(() => {
    refreshTweets();
    enableClickFunctionality();
  }, 10000)

});
