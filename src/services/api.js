const BASE = import.meta.env.VITE_API_BASE_URL || ''

async function request(path, options={}){
  if(!BASE){
    // Mock implementations extended for auth & notes
    if(path === '/friends'){
      return [
        {userId:'morteza', name:'Morteza', avatarUrl:'https://i.pravatar.cc/150?img=1'},
        {userId:'sara', name:'Sara', avatarUrl:'https://i.pravatar.cc/150?img=2'},
        {userId:'ali', name:'Ali', avatarUrl:'https://i.pravatar.cc/150?img=3'}
      ]
    }
    if(path === '/expenses' && !options.method){
      return [
        {expenseId:'e1', userId:'morteza', amount:120, note:'قهوه', createdAt:new Date(Date.now()-86400000).toISOString()},
        {expenseId:'e2', userId:'sara', amount:80, note:'نان', createdAt:new Date(Date.now()-46000000).toISOString()}
      ]
    }
    if(path === '/expenses' && options.method==='POST'){
      return {ok:true}
    }
    if(path === '/notes' && !options.method){
      return [
        {id:'n1', userId:'morteza', text:'خرید نون', createdAt:new Date(Date.now()-3600000).toISOString()}
      ]
    }
    if(path === '/notes' && options.method==='POST'){
      return {ok:true}
    }
    if(path === '/signup' && options.method==='POST'){
      const body = JSON.parse(options.body)
      return { user: { userId: body.name.toLowerCase(), name: body.name } }
    }
    if(path === '/login' && options.method==='POST'){
      const body = JSON.parse(options.body)
      return { user: { userId: body.name.toLowerCase(), name: body.name, avatarUrl: 'https://i.pravatar.cc/150?u='+body.name } }
    }
  }
  const url = BASE + path
  const res = await fetch(url, {headers:{'Content-Type':'application/json'}, ...options})
  if(!res.ok) throw new Error('Network error')
  return res.json()
}

export const api = {
  get: (path)=>request(path),
  post: (path, body)=>request(path, {method:'POST', body: JSON.stringify(body)}),
}
