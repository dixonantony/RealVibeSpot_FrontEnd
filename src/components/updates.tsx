import { updates } from '../content/updates'
import { AutomobileHub } from './automobile-hub'
import { MovieHub } from './movie-hub'

const dateLabel = new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
function formatDate(date:string){
 return dateLabel.format(new Date(date + 'T00:00:00Z'))
}

export function EditorialUpdates({section}:{section:'mobile'}){
 const items = updates[section].toSorted((a,b)=>b.date.localeCompare(a.date))
 return <section className="shelf">
  <h2>Latest updates</h2>
  {items.length ? <div className="card-grid">{items.map((entry,index)=><article className="card card-body" key={entry.date+entry.title+index}>
   <p className="eyebrow"><time dateTime={entry.date}>{formatDate(entry.date)}</time></p>
   <h3>{entry.title}</h3><p className="muted">{entry.summary}</p>
  </article>)}</div> : <p className="empty">No verified updates have been published yet.</p>}
 </section>
}

export function AutomobileNews(){
 const stories=updates.automobiles.toSorted((a,b)=>b.date.localeCompare(a.date))
 return <AutomobileHub stories={stories}/>
}

export function MovieReleases(){
 const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
 const monday = new Date(today+'T00:00:00Z')
 monday.setUTCDate(monday.getUTCDate()-(monday.getUTCDay()+6)%7)
 const sunday = new Date(monday)
 sunday.setUTCDate(sunday.getUTCDate()+6)
 const start = monday.toISOString().slice(0,10), end = sunday.toISOString().slice(0,10)
 const releases = updates.movies.filter(movie=>movie.date>=start&&movie.date<=end).toSorted((a,b)=>a.date.localeCompare(b.date))
 return <MovieHub releases={releases} weekLabel={formatDate(start)+' – '+formatDate(end)}/>
}
