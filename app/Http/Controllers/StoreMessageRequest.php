<?php

namespace App\Http\Controllers;

class StoreMessageRequest extends Controller
{
    public function authorize(): bool
    {
        return true;
    }

    
    public function rules(): array
    {
        return [
            'message' => 'nullable|string',
            'group_id' => 'required_without:receiver_id|nullable|exists:groups,id',
            'receiver_id' => 'required_without:group_id|nullable|exists:groups,id',
            'attachments' => 'nullable|array|max:10',
            'attachments.*' => 'file|max:1024000', 
        ];
    }
}
