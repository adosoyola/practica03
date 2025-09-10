<?php

namespace Tests\Feature;

use Tests\TestCase;

class UserRoutesTest extends TestCase
{
    /**
     * @group usuarios
     */
    public function test_users_route_returns_success()
    {
        $this->get('/users')
             ->assertStatus(200)
             ->assertSee('Bienvenido al modulo usuario');
    }
}

