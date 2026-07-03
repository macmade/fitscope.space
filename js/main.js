/*******************************************************************************
 * The MIT License (MIT)
 *
 * Copyright (c) 2026, Jean-David Gadina - www.xs-labs.com
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the Software), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED AS IS, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 ******************************************************************************/

"use strict";

/// Reveals the page's `.reveal` elements as they scroll into view.
///
/// Each element gains the `in` class once it enters the viewport, driven by an
/// `IntersectionObserver`, and is then unobserved so it animates only once. When
/// the browser does not provide `IntersectionObserver`, every element is revealed
/// immediately, so content is never left hidden.
function installScrollReveal()
{
    var revealItems = document.querySelectorAll( ".reveal" );

    if( ( "IntersectionObserver" in window ) == false )
    {
        revealItems.forEach
        (
            function( element )
            {
                element.classList.add( "in" );
            }
        );

        return;
    }

    var observer = new IntersectionObserver
    (
        function( entries )
        {
            entries.forEach
            (
                function( entry )
                {
                    if( entry.isIntersecting )
                    {
                        entry.target.classList.add( "in" );
                        observer.unobserve( entry.target );
                    }
                }
            );
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach
    (
        function( element )
        {
            observer.observe( element );
        }
    );
}

/// Generates a subtle field of glowing, twinkling stars inside the hero.
///
/// Each star is an absolutely-positioned element with a randomized size,
/// position, colour, glow and twinkle timing, appended to a layer that sits
/// behind the hero content. Does nothing if the hero is absent.
function installHeroStars()
{
    var hero = document.querySelector( ".hero" );

    if( hero === null )
    {
        return;
    }

    var layer      = document.createElement( "div" );
    layer.className = "hero-stars";

    layer.setAttribute( "aria-hidden", "true" );

    var count = 70;
    var i     = 0;

    for( i = 0; i < count; i++ )
    {
        var star = document.createElement( "span" );
        var size = Math.random() * 1.6 + 0.8;
        var blue = Math.random() < 0.35;
        var max  = Math.random() * 0.5 + 0.45;
        var tint = blue ? "120, 170, 255" : "255, 255, 255";

        star.className        = size > 1.85 ? "hero-star spikes" : "hero-star";
        star.style.width      = size.toFixed( 2 ) + "px";
        star.style.height     = size.toFixed( 2 ) + "px";
        star.style.left       = ( Math.random() * 100 ).toFixed( 2 ) + "%";
        star.style.top        = ( Math.random() * 100 ).toFixed( 2 ) + "%";
        star.style.background = blue ? "#bcd4ff" : "#ffffff";
        star.style.boxShadow  = "0 0 " + ( size * 2.5 + 2 ).toFixed( 1 ) + "px "
                                + ( size * 0.5 ).toFixed( 1 ) + "px rgba( " + tint + ", "
                                + ( max * 0.8 ).toFixed( 2 ) + " )";

        star.style.setProperty( "--dur", ( Math.random() * 3.5 + 2.5 ).toFixed( 2 ) + "s" );
        star.style.setProperty( "--delay", ( Math.random() * 5 ).toFixed( 2 ) + "s" );
        star.style.setProperty( "--min", ( max * 0.2 ).toFixed( 2 ) );
        star.style.setProperty( "--max", max.toFixed( 2 ) );

        layer.appendChild( star );
    }

    hero.appendChild( layer );
}

installScrollReveal();
installHeroStars();
