<script lang="ts">
    import logout from '#lib/assets/logout.svg';
    import login from '#lib/assets/login.svg';

    interface Props {
        username?: string;
    }

    const { username }: Props = $props();
</script>

{#if username}
    <a class="username" href="/me">{username}</a>
    <form action="/logout" method="POST">
        <button title="Logout" class="login-logout-button">
            <img src={logout} alt="Logout">
        </button>
    </form>
{:else}
    <a href="/login" class="login-logout-button" title="Login">
        <img src={login} alt="Login">
    </a>
{/if}

<style>
    .username {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-weight: bold;
        text-decoration: none;
        color: var(--color-text);
    }

    .login-logout-button {
        background-color: transparent;
        border: none;
        height: 2.5rem;
        display: flex;
        cursor: pointer;
    }

    @media (max-width: 900px) {
        .username {
            flex: 1;
            text-align: right;
        }

        .login-logout-button {
            height: 44px;
            box-sizing: border-box;
        }
    }
</style>
