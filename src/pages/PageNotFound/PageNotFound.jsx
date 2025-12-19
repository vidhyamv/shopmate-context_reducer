import PageNotFoundImage from './../../assets/pagenotfound.webp'
import {Button} from './../../components'
import { Link } from 'react-router-dom'
import useTitle from '../../hooks/useTitle';

function PageNotFound({title}) {

  console.log(title)

  useTitle(title);

  return (
    <main>
        <section className='container'>
          <div className='page-not-found'>
            <p className='page-title'>404, Oops!</p>
            <div className='page-image'>
              <img className="img" src={PageNotFoundImage} alt="404 Page Not Found" />
            </div>
          </div>
          <div className='page-button'>
            <Link to="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </section>
    </main>
  )
}

export default PageNotFound
