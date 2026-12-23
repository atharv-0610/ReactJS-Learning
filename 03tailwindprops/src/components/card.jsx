// 1. PROPS DESTRUCTURING + DEFAULT VALUE:
// Instead of writing (props) and props.username, we pull 'username' and 'btnText' straight out using { }.
// btnText="visit me" is a default fallback—if no btnText is passed in, it automatically shows "visit me".
function Card({username, btnText="visit me"}) {
    console.log(username);
  return (
    // 2. OUTER CARD BOX:
    // 'relative' lets the dark gradient and text sit ON TOP of the photo using 'absolute' below
    <div className="relative h-[400px] w-[300px] rounded-md ">
  {/* Background photo: 'object-cover' crops it cleanly to fill the box without stretching */}
  <img
    src="https://images.unsplash.com/photo-1546961329-78bef0414d7c?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fHVzZXJ8ZW58MHx8MHx8&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60"
    alt="AirMax Pro"
    className="z-0 h-full w-full rounded-md object-cover"
  />
  {/* 3. DARK GRADIENT OVERLAY: Fades dark grey at the bottom to transparent at the top so white text is easy to read */}
  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>

  {/* 4. TEXT & BUTTON LAYER: Pinned to the bottom-left corner over the image */}
  <div className="absolute bottom-4 left-4 text-left">
    {/* Displays whichever username prop you passed into <Card username="..." /> */}
    <h1 className="text-lg font-semibold text-white">{username}</h1>
    <p className="mt-2 text-sm text-gray-300">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi,
      debitis?
    </p>
    <button className="mt-2 inline-flex cursor-pointer items-center text-sm font-semibold text-white">
      {/* Shows the custom btnText prop, or falls back to "visit me" */}
      {btnText} →
    </button>
  </div>
</div>
  )
}

// 5. Shares 'Card' so App.jsx can reuse it as <Card username="hitesh" btnText="click me" />
export default Card