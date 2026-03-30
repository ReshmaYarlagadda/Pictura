 let btn=document.querySelector('#btn');
    let sidebar=document.querySelector('.sidebar');
    btn.onclick=function(){
        sidebar.classList.toggle('active');
    };
    const container = document.getElementById("post-container");
    const latestPost = JSON.parse(localStorage.getItem("latestPost"));

    if (latestPost) {
      const post = document.createElement("div");
      post.innerHTML = `
      <div class="post-card">
        <div class="post-image">
          <img src="${latestPost.image}" alt="Uploaded Image">
        </div>
        <div class="post-text-content">
          <div class="post-title">${latestPost.title}</div>
          <div class="post-text">${latestPost.content}</div>
        </div>
        <div class="actions">
          <button class="like">❤️</button><br>
          <button class="like"> 🔗</button><br>
          <button class="like">💬</button><br>
        </div>  
      </div>  
      `;
      container.appendChild(post);
      localStorage.removeItem("latestPost");
    } else {
      container.innerHTML = ``;
    }
 let url=window.location.href;  //current page 
        let socialMediaShare=
        {
            'whatsapp':'https://api.whatsapp.com/send?text='+url,
            'insta':'https://www.instagram.com/?text='+url,
            'fb':'https://facebook.com/share/sharer.php?u='+url,
            'twitter':'https://twitter.com/share?url='+url,
            'linkedin':'https://www.linked.com/shareArticle?min=true&url='+url,

        }
        function sharePage(site){
            window.open(socialMediaShare[site])
        }