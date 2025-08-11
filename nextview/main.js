// main.js - Carga de contenido desde Supabase
document.addEventListener('DOMContentLoaded', async () => {

    async function loadContent(sectionId, categoria) {
        try {
            const { data, error } = await supabase
                .from('contenido')
                .select('*')
                .eq('categoria', categoria);

            if (error) throw error;

            console.log(`Datos para categoría '${categoria}':`, data);  // <--- Aquí

            const container = document.getElementById(sectionId);

            if (!data || data.length === 0) {
                container.innerHTML = `<p>No hay contenido disponible.</p>`;
                return;
            }

            container.innerHTML = data.map(item => `
  <div class="content-card">
    <img src="${item.poster_url}" alt="${item.titulo}" class="card-img" onclick="location.href='detail.html?id=${item.id}'">
    <div class="card-info" onclick="location.href='detail.html?id=${item.id}'">
      <h3>${item.titulo}</h3>
    </div>
    <button class="btn btn-primary" onclick="event.stopPropagation(); addFavorite(${item.id});">
      <i class="fas fa-heart"></i> Favoritos
    </button>
  </div>
`).join('');

        } catch (err) {
            console.error(`Error cargando ${categoria}:`, err.message);
        }
    }

    // Cargar cada categoría
    await loadContent('newReleases', 'nuevo');
    await loadContent('popularMovies', 'popular');
    await loadContent('recommendedMovies', 'recomendado');
    await loadContent('trendingMovies', 'tendencia');
    await loadContent('continueWatching', 'continuar');
});

async function addFavorite(contentId) {
    // Obtener usuario actual
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        alert('Debes iniciar sesión para añadir favoritos.');
        return;
    }

    // Insertar favorito
    const { error } = await supabase
        .from('favoritos')
        .insert([{ user_id: user.id, content_id: contentId }])
        .select();

    if (error) {
        if (error.code === '23505') { // Error de clave duplicada (si agregas índice único)
            alert('Este contenido ya está en tus favoritos.');
        } else {
            alert('Error al agregar favorito.');
            console.error(error);
        }
        return;
    }

    alert('Contenido añadido a favoritos.');
}
