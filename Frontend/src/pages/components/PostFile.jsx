

postState.posts.map((post)=>{
  return (
    <div key={post._id} className={StylePropertyMap.singleCard} >
      <div className={Styles.singleCard__profileContainer} >
       <img className={styles.userProfile} src={`${BASE_URL}`} ></img>
       <P>{post.userId.name}</P>
      </div>
    </div>
  )
})