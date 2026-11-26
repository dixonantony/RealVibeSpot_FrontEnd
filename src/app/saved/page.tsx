import { Library } from '../../components/preferences'
export const metadata={title:'Saved items',description:'Bookmarks, products and wishlist items saved in this browser.',robots:{index:false,follow:false}}
export default function Saved(){return <><div className="page-intro"><h1>Saved items</h1></div><Library/></>}