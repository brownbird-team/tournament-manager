
<script lang="ts">
    let { data } = $props();
    let userData = $derived(data.userData);
</script>

<div class="user_container">
    <div class="user_info_container">
        <div class="profile_picture">
            <img src={userData.profilePic} alt="Profile pic" />
        </div>

        <div class="user_info">
            <div class="name_settings">
                <p>{userData.username}</p>
            </div>

            <hr />

            {#if userData.desc}
                <div class="desc">
                    <p>{userData.desc}</p>
                </div>
            {/if}
        </div>
    </div>
</div>

<style>
    * {
        box-sizing: border-box;
    }

    .user_container {
        min-height: 100vh;
        width: 100%;
        padding: 1.5rem 2rem;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }

    .user_info_container {
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 2rem;
        padding: 1rem;
        background-color: var(--color-framebg);
        border-radius: 8px;
    }

    .profile_picture {
        flex: 0 0 150px;
        width: 150px;
        height: 150px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        border-radius: 50%;
        border: 2px var(--color-border) solid;
    }

    .profile_picture img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .user_info {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
    }

    .name_settings {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .name_settings p {
        font-size: 1.7rem;
        font-weight: 700;
        margin: 0;
        overflow-wrap: anywhere;
    }

    .user_info hr {
        width: 60%;
        margin: 0.2rem 0;
        border: 0;
        border-top: 1px solid var(--color-text);
    }

    .desc p {
        margin: 0;
        overflow-wrap: anywhere;
        font-family: Arial, Helvetica, sans-serif;
    }

    @media (max-width: 700px) {
        .user_container {
            padding: 1rem;
        }

        .user_info_container {
            align-items: flex-start;
            gap: 1rem;
        }

        .profile_picture {
            flex: 0 0 100px;
            width: 100px;
            height: 100px;
        }

        .name_settings p {
            font-size: 1.3rem;
        }
    }

    @media (max-width: 420px) {
        .user_info_container {
            flex-direction: column;
        }

        .profile_picture {
            align-self: center;
        }
    }
</style>
