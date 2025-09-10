<?php

namespace Tests\Feature;

use Tests\TestCase;

class CursoRoutesTest extends TestCase
{
    /**
     * @group cursos
     */
    public function test_curso_route_returns_success()
    {
        $this->get('/cursos')
             ->assertStatus(200)
             ->assertSee('Bienvenido al modulo cursos');
    }
}