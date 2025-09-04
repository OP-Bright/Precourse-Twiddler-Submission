$(() => {
  const $page = $('#all-contents');

  const $tweetsDiv = $('<div class="tweets"></div>');

  $page.append($tweetsDiv);

  let currentTweets = 0;

  const $tweets = streams.home.map((tweet) => {
    currentTweets++;
    const $tweet = $('<div class="tweet"></div>');
    const text = `@${tweet.user}: ${tweet.message}`;
    const timestamp = `Posted ${moment().format("dddd, MMMM Do YYYY, h:mm:ss a")}`;

    $tweet.text(text);
    $tweet.append(`<p class="timestamp"> ${timestamp} </p>`)

    return $tweet;
  });

  let refreshTweets = () => {
    for(let i = streams.home.length - 1; i > currentTweets; i--) {
          const $tweet = $('<div class="tweet"></div>');
         const text = `@${streams.home[i].user}: ${streams.home[i].message}`;
         const timestamp = `Posted ${moment().format("dddd, MMMM Do YYYY, h:mm:ss a")}`;

         $tweet.text(text);
         $tweet.append(`<p class="timestamp"> ${timestamp} </p>`)

         $tweets.unshift($tweet);
    }
    currentTweets = $tweets.length;
    $tweetsDiv.empty();
    $tweetsDiv.append($tweets);
  }

  $tweetsDiv.append($tweets);

  setInterval(refreshTweets, 10000)

});
