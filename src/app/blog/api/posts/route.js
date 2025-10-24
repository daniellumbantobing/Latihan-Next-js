let posts = [
    {id:1,title: "Belajar SSR di Next.js", body: "Ini adalah konten post pertama", createdby : "daniellumbantobing05@gmail.com"},
    {id:2,title: "Apa itu ISR?", body: "ISR adalah kombinasi static dan regenerasi otomatis.", createdby : "daniellumbantobing05@gmail.com"}
];

export async function GET() {

    return Response.json(posts);
}

export async function POST(request) {

    const newPost = await request.json();
    let id = posts.length + 1;
    newPost.id = id;

    posts.push(newPost);
    return Response.json({success: true, message : "Post berhasil ditambahkan", post: newPost});
}

export async function PUT(request) {
    const getData = await request.json();
    const index = posts.findIndex(a=> a.id == getData.id);
    if(index !== -1){
        posts[index] = getData;
        return Response.json({success:true, message: "Post berhasil diupdate", post: posts[index]});
    }

    return Response.json({success:false, message: "Post tidak ditemukan"});
}

export async function DELETE(request) {
    let { id } = await request.json();
    if(typeof id === "string")
        id = Number(id);
    posts = posts.filter(a => a.id !== id);
    //console.log(posts)
    return Response.json({ success: true, message: "Post berhasil dihapus" });
}
