// 1. Brings in useLoaderData from React Router to read the data fetched by githubInfoLoader
import { useLoaderData } from 'react-router-dom'

function Github() {
    // 2. Gets the pre-loaded GitHub API data directly from the route's loader (no loading flicker!)
    const data = useLoaderData()

    // 3. Old way (commented out): fetching inside useEffect AFTER the page already appears on screen
    // const [data, setData] = useState([])
    // useEffect(() => {
    //  fetch('https://api.github.com/users/atharv-0610')
    //  .then(response => response.json())
    //  .then(data => {
    //     console.log(data);
    //     setData(data)
    //  })
    // }, [])
    
  return (
    // Displays the follower count and profile picture straight from the loaded 'data' object
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
      Github followers: {data.followers}
      <img src={data.avatar_url} alt="Git picture" width={300} />
    </div>
  )
}

export default Github
