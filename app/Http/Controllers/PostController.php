<?php

namespace App\Http\Controllers;


use Inertia\Inertia;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{

    public function index(){

        $posts = Post::latest()->paginate(5);
        return inertia('Home', ['user' => "Test",'posts' => $posts]);
    }


    public function create()
    {
        return inertia('Create');
    }


    public function store(Request $request)
    {
        $fields =  $request->validate(
            [
                "body" => ["required"]
            ]
        );

        Post::create($fields);

        return redirect('/');

    }


    public function show(Post $post)
    {
        return inertia('Show',['post'=>$post]);
    }


    public function edit(Post $post)
    {
        return inertia('Edit',['post'=>$post]);
    }


    public function update(Request $request, Post $post)
    {
        $fields =  $request->validate(
            [
                "body" => ["required"]
            ]
        );

        $post->update($fields);

        return redirect('/posts/' . $post->id)->with(
            'message', 'Post Updated successfully'
        );
    }


    public function destroy(Post $post)
    {
        $post->delete();

        return redirect('/')->with(
            'message', 'Post deleted successfully'
        );
    }
}
