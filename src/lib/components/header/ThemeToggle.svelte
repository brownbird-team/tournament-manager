<script lang="ts">
    import themeDark from '#lib/assets/themeDark.png';
    import themeLight from '#lib/assets/themeLight.png';

    let isThemeLight = $state(false);

    function toggleTheme() {
        isThemeLight = !isThemeLight;
        document.documentElement.setAttribute(
            'data-theme', isThemeLight ? 'light' : 'dark'
        );
    }
</script>

<button class="theme" title="Toggle theme" onclick={toggleTheme}>
    <img src={isThemeLight ? themeLight : themeDark} alt="Theme" />
</button>

<style>
    .theme {
        display: flex;
        align-items: center;
        justify-content: center;
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        margin: 0 5px;
    }

    .theme > img {
        max-width: 30px;
        max-height: 30px;
    }

    @media (max-width: 900px) {
        .theme {
            min-width: 44px;
            min-height: 44px;
            margin: 0;
        }
    }
</style>
