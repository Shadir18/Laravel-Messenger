<?php

use App\Http\Resources\MessageResource;
use App\Models\Message;
use App\Models\User;

it('includes the sender name and avatar in message resources', function () {
    $sender = User::factory()->create([
        'name' => 'Taylor',
        'avatar' => 'avatars/taylor.jpg',
    ]);
    $receiver = User::factory()->create();
    $message = Message::create([
        'message' => 'Hello',
        'sender_id' => $sender->id,
        'receiver_id' => $receiver->id,
    ]);

    $data = (new MessageResource($message))->resolve(request());

    expect($data['sender']['name'])->toBe('Taylor')
        ->and($data['sender']['avatar_url'])->not->toBeNull();
});
