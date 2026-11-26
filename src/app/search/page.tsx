import { Explorer } from '../../components/explorer'
import { searchIndex } from '../../lib/content'
export const metadata={title:'Search',description:'Search editorial features, product profiles and shopping discovery.',robots:{index:false,follow:false}}
export default function SearchPage(){return <><div className="page-intro"><h1>Search</h1><p>Find stories, product profiles, sample deals and buying guides.</p></div><Explorer items={searchIndex()} search/></>}