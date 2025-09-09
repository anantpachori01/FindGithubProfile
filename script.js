let searchbtn = document.querySelector('.search')
let usernameinp = document.querySelector('.usernameinp')
let card = document.querySelector('.card')

function getProfileData(username) {
    return fetch(`https://api.github.com/users/${username}`).then(raw=>{
        if (!raw.ok)
            throw new Error("User not found.");
        return raw.json();
    })
}

function getRepos(username) {
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw)=>{
        if (!raw.ok) throw new Error("Failed to fetch repos...")
    })
}

function decorateProfileData(details) {
    console.log(details)
   let data = ` <img src="${details.avatar_url}" alt="User Avatar" class="w-32 h-32 rounded-full shadow-md border" />
      
    
      <div class="flex-1">
        <h2 class="text-2xl font-bold text-gray-800">${details.name}</h2>
        <p class="text-gray-600 mt-1">@${details.login}</p>
        <p class="text-gray-600 mt-2">${details.bio ? details.bio :"Sorry there is no bio"}</p>
        <div class=" grid grid-cols-3 gap-4 mt-6 text-center">
          <div class="bg-gray-50 rounded-xl p-4 shadow-sm hover:shadow-md transition">
            <p class="text-gray-500 text-sm">Repos</p>
            <p class="text-lg font-semibold text-gray-800">${details.public_repos}</p>
          </div>
          <div class="bg-gray-50 rounded-xl p-4 shadow-sm hover:shadow-md transition">
            <p class="text-gray-500 text-sm">Followers</p>
            <p class="text-lg font-semibold text-gray-800">${details.followers}</p>
          </div>
          <div class="bg-gray-50 rounded-xl p-4 shadow-sm hover:shadow-md transition">
            <p class="text-gray-500 text-sm">Following</p>
            <p class="text-lg font-semibold text-gray-800">${details.following}</p>
          </div>
        </div>
         <div class="mt-6 text-gray-700 space-y-2">
          <p><strong>Company:</strong>${details.company ? details.company : "N/A"}</p>
          <p><strong>Location:</strong>${details.location ? details.location : "N/A"}</p>
          <p><strong>Blog:</strong> <a href="#" target="_blank" class="text-blue-600 hover:underline">${details.blog}</a></p>
        </div>
     </div>`
    card.innerHTML = data;
}



searchbtn.addEventListener('click',function() {
    let username=usernameinp.value.trim();
    if (username.length>0) {
       getProfileData(username).then((data)=>{
           decorateProfileData(data);
       });

    } else {
       alert(); 
    }
})