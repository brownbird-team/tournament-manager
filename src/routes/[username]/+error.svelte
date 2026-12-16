<script lang="ts">
    import { page } from '$app/state';
    import pic from '#lib/assets/huh-cat.gif';
</script>

<div class="error_container">
    <h1>404</h1>
    <hr/>
    <h2>User not found</h2>
    <img src={pic} alt="confused cat" />
    <p>{page.error?.message ?? 'Hmm...that doesn\'t seem right'}</p>
    <a href="/">Go back</a>
</div>

<style>
    .error_container {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        text-align: center;
        gap: 0.75rem;
        padding: 2rem;
    }

    h1 {
        font-size: 5rem;
        margin: 0;
    }

    h2, p {
        margin: 0;
    }

    a {
        margin-top: 1rem;
        color: var(--color-text);
    }

    img{
        border: solid 3px var(--color-text);
    }

    hr{
        width: 80%;
        border: none;
        border-top: 1px solid #452d1e;
    }
</style>