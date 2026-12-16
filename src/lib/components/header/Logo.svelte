<script lang="ts">
    import logo from '#lib/assets/logo.png';

    interface Props {
        appName: string;
    }

    const { appName }: Props = $props();
</script>

<a class="identity" href="/">
    <img src={logo} alt="Logo" />
    <h1>{appName}</h1>
</a>

<style>
    .identity {
        display: flex;
        align-items: center;
        min-width: 0;
        font-size: 0.6rem;
        color: var(--color-text);
        gap: 1rem;
        text-decoration: none;
    }

    .identity img {
        height: 3rem;
    }

    @media (max-width: 900px) {
        .identity {
            font-size: 0.5rem;
            gap: 0.5rem;
        }

        .identity img {
            height: 2.5rem;
        }
    }
</style>
